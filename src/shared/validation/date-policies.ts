export interface FlagDependentDatePolicy {
  kind: "flagDependent";
  requiredMessage: string;
  flagConflictMessage: string;
  beforeStartMessage: string;
}

export interface OptionalDatePolicy {
  kind: "optionalDate";
  beforeStartMessage: string;
}

export type DatePolicy = FlagDependentDatePolicy | OptionalDatePolicy;

export type DatePolicyMode = "full" | "partial" | "model";

export interface DatePolicyValues {
  startDate?: Date | null;
  date?: Date | null;
  flag?: boolean | null;
}

export const certificationDatePolicy: FlagDependentDatePolicy = {
  kind: "flagDependent",
  requiredMessage: "Expiry date is required when certification expires.",
  flagConflictMessage:
    "Expiry date must be omitted when certification does not expire.",
  beforeStartMessage: "Expiry date cannot be before issue date.",
};

export const educationDatePolicy: FlagDependentDatePolicy = {
  kind: "flagDependent",
  requiredMessage: "End date is required when education is not current.",
  flagConflictMessage: "End date must be omitted when education is current.",
  beforeStartMessage: "End date cannot be before start date.",
};

export const experienceDatePolicy: OptionalDatePolicy = {
  kind: "optionalDate",
  beforeStartMessage: "End date cannot be before start date.",
};

export function getDatePolicyIssues(
  policy: DatePolicy,
  values: DatePolicyValues,
  mode: DatePolicyMode = "full"
): string[] {
  const issues: string[] = [];
  const { startDate, date, flag } = values;

  if (policy.kind === "flagDependent") {
    if (flag && date != null) {
      issues.push(policy.flagConflictMessage);
    }

    const requiresDate =
      mode === "model" ? false : mode === "partial" ? flag === false : !flag;
    if (requiresDate && date == null) {
      issues.push(policy.requiredMessage);
    }
  }

  if (
    date != null &&
    startDate != null &&
    date.getTime() < startDate.getTime()
  ) {
    issues.push(policy.beforeStartMessage);
  }

  return issues;
}
