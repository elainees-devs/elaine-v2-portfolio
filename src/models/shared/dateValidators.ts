import mongoose, { type Query, type Schema } from "mongoose";
import {
  getDatePolicyIssues,
  type DatePolicy,
} from "../../shared/validation/date-policies";

export interface DateConsistencyConfig {
  dateField: string;
  startDateField: string;
  flagField: string;
  policy: DatePolicy;
}

type UpdateRecord = Record<string, unknown>;

function isQueryContext(value: unknown): value is Query<unknown, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as { getUpdate?: unknown }).getUpdate === "function" &&
    typeof (value as { getFilter?: unknown }).getFilter === "function"
  );
}

function asRecord(value: unknown): UpdateRecord | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return null;
  }

  return value as UpdateRecord;
}

function toDateOrNullish(value: unknown): Date | null | undefined {
  if (value == null || value instanceof Date) {
    return value;
  }

  if (typeof value === "string" || typeof value === "number") {
    return new Date(value);
  }

  return undefined;
}

function toFlagOrNullish(value: unknown): boolean | null | undefined {
  if (value == null || typeof value === "boolean") {
    return value;
  }

  if (value === "true") {
    return true;
  }

  if (value === "false") {
    return false;
  }

  return undefined;
}

function isPolicyValid(
  config: DateConsistencyConfig,
  startDate: unknown,
  date: unknown,
  flag: unknown
): boolean {
  return (
    getDatePolicyIssues(
      config.policy,
      {
        startDate: toDateOrNullish(startDate),
        date: toDateOrNullish(date),
        flag: toFlagOrNullish(flag),
      },
      "model"
    ).length === 0
  );
}

function firstIssueMessage(
  config: DateConsistencyConfig,
  startDate: unknown,
  date: unknown,
  flag: unknown
): string | undefined {
  return getDatePolicyIssues(
    config.policy,
    {
      startDate: toDateOrNullish(startDate),
      date: toDateOrNullish(date),
      flag: toFlagOrNullish(flag),
    },
    "model"
  )[0];
}

function getUpdateValue(
  update: UpdateRecord,
  field: string,
  includeSetOnInsert: boolean
): { found: boolean; value?: unknown } {
  const unset = asRecord(update.$unset);
  if (unset && Object.prototype.hasOwnProperty.call(unset, field)) {
    return { found: true, value: undefined };
  }

  const set = asRecord(update.$set);
  if (set && Object.prototype.hasOwnProperty.call(set, field)) {
    return { found: true, value: set[field] };
  }

  if (Object.prototype.hasOwnProperty.call(update, field)) {
    return { found: true, value: update[field] };
  }

  if (includeSetOnInsert) {
    const setOnInsert = asRecord(update.$setOnInsert);
    if (
      setOnInsert &&
      Object.prototype.hasOwnProperty.call(setOnInsert, field)
    ) {
      return { found: true, value: setOnInsert[field] };
    }
  }

  return { found: false };
}

function createDatePolicyValidator(
  config: DateConsistencyConfig
): (this: unknown, value: unknown) => boolean {
  return function (this: unknown, value: unknown): boolean {
    if (isQueryContext(this)) {
      return true;
    }

    const doc = asRecord(this);
    return isPolicyValid(
      config,
      doc?.[config.startDateField],
      value,
      doc?.[config.flagField]
    );
  };
}

function throwDateValidationError(
  path: string,
  value: unknown,
  message: string
): never {
  const error = new mongoose.Error.ValidationError();
  error.addError(
    path,
    new mongoose.Error.ValidatorError({
      path,
      message,
      value,
      type: "user defined",
    })
  );
  throw error;
}

function assertConsistentDates(
  startDate: unknown,
  date: unknown,
  flag: unknown,
  config: DateConsistencyConfig
): void {
  const message = firstIssueMessage(config, startDate, date, flag);
  if (message !== undefined) {
    throwDateValidationError(config.dateField, date, message);
  }
}

function isTrackingFieldUpdated(
  update: UpdateRecord,
  fields: string[],
  isUpsert: boolean
): boolean {
  return fields.some(
    (field) => getUpdateValue(update, field, isUpsert).found
  );
}

function resolveMergedField(
  update: UpdateRecord,
  existing: UpdateRecord,
  field: string,
  isUpsert: boolean
): unknown {
  const change = getUpdateValue(update, field, isUpsert);
  return change.found ? change.value : existing[field];
}

function applyQueryDateConsistencyGuard(
  schema: Schema,
  config: DateConsistencyConfig
): void {
  schema.pre(
    "validate",
    { query: true, document: false },
    async function (this: unknown) {
      const query = this as Query<unknown, unknown>;
      const rawUpdate = query.getUpdate();

      if (
        asRecord(rawUpdate) === null ||
        typeof (rawUpdate as { $validate?: unknown }).$validate === "function"
      ) {
        return;
      }

      const update = asRecord(rawUpdate) as UpdateRecord;
      const isUpsert = Boolean(query.getOptions().upsert);
      const trackedFields = [
        config.dateField,
        config.startDateField,
        config.flagField,
      ];

      if (
        !isUpsert &&
        !isTrackingFieldUpdated(update, trackedFields, false)
      ) {
        return;
      }

      const projection = `${config.startDateField} ${config.dateField} ${config.flagField}`;
      const isUpdateMany =
        (query as unknown as { op?: string }).op === "updateMany";

      let existingQuery = query.model
        .find(query.getFilter())
        .select(projection)
        .lean();

      if (!isUpdateMany) {
        existingQuery = existingQuery.limit(1);
        const sort = query.getOptions().sort;
        if (sort) {
          existingQuery = existingQuery.sort(
            sort as Parameters<typeof existingQuery.sort>[0]
          );
        }
      }

      const existingResult: unknown = await existingQuery;
      const existingDocs = Array.isArray(existingResult)
        ? existingResult
            .map((item) => asRecord(item))
            .filter((item): item is UpdateRecord => item !== null)
        : [];

      if (existingDocs.length === 0) {
        if (!isUpsert) {
          return;
        }

        assertConsistentDates(
          getUpdateValue(update, config.startDateField, true).value,
          getUpdateValue(update, config.dateField, true).value,
          getUpdateValue(update, config.flagField, true).value,
          config
        );
        return;
      }

      for (const doc of existingDocs) {
        assertConsistentDates(
          resolveMergedField(update, doc, config.startDateField, false),
          resolveMergedField(update, doc, config.dateField, false),
          resolveMergedField(update, doc, config.flagField, false),
          config
        );
      }
    }
  );
}

function applyDocumentDateConsistencyGuard(
  schema: Schema,
  config: DateConsistencyConfig
): void {
  schema.pre(
    "validate",
    { document: true, query: false },
    function (this: unknown) {
      const doc = this as UpdateRecord & {
        invalidate: (path: string, message: string) => unknown;
      };

      const message = firstIssueMessage(
        config,
        doc[config.startDateField],
        doc[config.dateField],
        doc[config.flagField]
      );

      if (message !== undefined) {
        doc.invalidate(config.dateField, message);
      }
    }
  );
}

export function applyDateConsistencyValidation(
  schema: Schema,
  config: DateConsistencyConfig
): void {
  schema.path(config.dateField).validate({
    validator: createDatePolicyValidator(config),
    message: function (this: unknown, props: { value: unknown }) {
      const record = asRecord(this);
      const message = record
        ? firstIssueMessage(
            config,
            record[config.startDateField],
            props.value,
            record[config.flagField]
          )
        : undefined;

      if (message !== undefined) {
        return message;
      }

      return config.policy.kind === "flagDependent"
        ? config.policy.requiredMessage
        : config.policy.beforeStartMessage;
    },
  });

  applyDocumentDateConsistencyGuard(schema, config);
  applyQueryDateConsistencyGuard(schema, config);
}
