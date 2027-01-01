import assert from "node:assert/strict";
import { describe, test } from "node:test";
import type { z } from "zod";
import {
  createEducationSchema,
  updateEducationSchema,
  type CreateEducationInput,
  type UpdateEducationInput,
} from "../../src/validators/education";

const START_DATE = "2020-09-01T00:00:00.000Z";
const END_DATE = new Date("2024-06-01T00:00:00.000Z");
const BEFORE_START_DATE = "2019-06-01T00:00:00.000Z";

const REQUIRED_MESSAGE = "End date is required when education is not current.";
const CONFLICT_MESSAGE = "End date must be omitted when education is current.";
const BEFORE_START_MESSAGE = "End date cannot be before start date.";

function baseCreate() {
  return {
    institution: "University of Nairobi",
    qualification: "BSc Computer Science",
    fieldOfStudy: "Computer Science",
    startDate: START_DATE,
    isCurrent: false,
  };
}

function messagesForField(
  result: z.ZodSafeParseResult<CreateEducationInput | UpdateEducationInput>,
  field: string
): string[] {
  assert.equal(result.success, false, "Expected schema validation to fail");
  if (result.success) {
    return [];
  }

  return result.error.issues
    .filter((issue) => issue.path.join(".") === field)
    .map((issue) => issue.message);
}

describe("createEducationSchema date policy", () => {
  test("accepts endDate after startDate when isCurrent is false", () => {
    const result = createEducationSchema.safeParse({
      ...baseCreate(),
      endDate: END_DATE,
    });
    assert.equal(result.success, true);
    if (result.success) {
      assert.equal(result.data.endDate?.getTime(), END_DATE.getTime());
      assert.equal(result.data.displayOrder, 0);
      assert.equal(result.data.isPublished, false);
    }
  });

  test("accepts endDate equal to startDate", () => {
    const result = createEducationSchema.safeParse({
      ...baseCreate(),
      endDate: START_DATE,
    });
    assert.equal(result.success, true);
  });

  test("accepts isCurrent true with omitted endDate", () => {
    const result = createEducationSchema.safeParse({
      ...baseCreate(),
      isCurrent: true,
    });
    assert.equal(result.success, true);
  });

  test("accepts isCurrent true with endDate explicitly undefined", () => {
    const result = createEducationSchema.safeParse({
      ...baseCreate(),
      isCurrent: true,
      endDate: undefined,
    });
    assert.equal(result.success, true);
  });

  test("rejects missing endDate when isCurrent is false", () => {
    const result = createEducationSchema.safeParse(baseCreate());
    assert.deepEqual(messagesForField(result, "endDate"), [REQUIRED_MESSAGE]);
  });

  test("rejects undefined endDate when isCurrent is false", () => {
    const result = createEducationSchema.safeParse({
      ...baseCreate(),
      endDate: undefined,
    });
    assert.deepEqual(messagesForField(result, "endDate"), [REQUIRED_MESSAGE]);
  });

  test("rejects supplied endDate when isCurrent is true", () => {
    const result = createEducationSchema.safeParse({
      ...baseCreate(),
      isCurrent: true,
      endDate: END_DATE,
    });
    assert.deepEqual(messagesForField(result, "endDate"), [CONFLICT_MESSAGE]);
  });

  test("rejects endDate equal to startDate when isCurrent is true", () => {
    const result = createEducationSchema.safeParse({
      ...baseCreate(),
      isCurrent: true,
      endDate: START_DATE,
    });
    assert.deepEqual(messagesForField(result, "endDate"), [CONFLICT_MESSAGE]);
  });

  test("rejects endDate before startDate", () => {
    const result = createEducationSchema.safeParse({
      ...baseCreate(),
      endDate: BEFORE_START_DATE,
    });
    assert.deepEqual(messagesForField(result, "endDate"), [BEFORE_START_MESSAGE]);
  });

  test("rejects endDate before startDate even when isCurrent is true", () => {
    const result = createEducationSchema.safeParse({
      ...baseCreate(),
      isCurrent: true,
      endDate: BEFORE_START_DATE,
    });
    const messages = messagesForField(result, "endDate");
    assert.ok(messages.includes(CONFLICT_MESSAGE));
    assert.ok(messages.includes(BEFORE_START_MESSAGE));
  });

  test("coerces null endDate to epoch rather than treating it as omitted", () => {
    const completedResult = createEducationSchema.safeParse({
      ...baseCreate(),
      endDate: null,
    });
    assert.deepEqual(messagesForField(completedResult, "endDate"), [
      BEFORE_START_MESSAGE,
    ]);

    const currentResult = createEducationSchema.safeParse({
      ...baseCreate(),
      isCurrent: true,
      endDate: null,
    });
    const currentMessages = messagesForField(currentResult, "endDate");
    assert.ok(currentMessages.includes(CONFLICT_MESSAGE));
    assert.ok(currentMessages.includes(BEFORE_START_MESSAGE));
  });

  test("rejects invalid endDate string with field validation message", () => {
    const result = createEducationSchema.safeParse({
      ...baseCreate(),
      endDate: "not-a-date",
    });
    assert.deepEqual(messagesForField(result, "endDate"), [
      "A valid end date is required",
    ]);
  });

  test("requires isCurrent boolean and rejects unknown keys", () => {
    const missingFlag = baseCreate() as Record<string, unknown>;
    delete missingFlag.isCurrent;
    const missingFlagResult = createEducationSchema.safeParse(missingFlag);
    assert.equal(missingFlagResult.success, false);
    if (!missingFlagResult.success) {
      assert.ok(
        missingFlagResult.error.issues.some((issue) =>
          issue.path.includes("isCurrent")
        )
      );
    }

    const unknownKeyResult = createEducationSchema.safeParse({
      ...baseCreate(),
      endDate: END_DATE,
      unexpectedField: true,
    });
    assert.equal(unknownKeyResult.success, false);
  });
});

describe("updateEducationSchema date policy", () => {
  test("accepts unrelated partial updates without requiring endDate", () => {
    const result = updateEducationSchema.safeParse({
      qualification: "MSc Computer Science",
    });
    assert.equal(result.success, true);
  });

  test("accepts isCurrent true alone in a partial update", () => {
    const result = updateEducationSchema.safeParse({ isCurrent: true });
    assert.equal(result.success, true);
  });

  test("accepts isCurrent false with endDate in the same payload", () => {
    const result = updateEducationSchema.safeParse({
      isCurrent: false,
      endDate: END_DATE,
    });
    assert.equal(result.success, true);
  });

  test("accepts endDate alone without isCurrent in the payload", () => {
    const result = updateEducationSchema.safeParse({ endDate: END_DATE });
    assert.equal(result.success, true);
  });

  test("accepts startDate and endDate equal in a partial update", () => {
    const result = updateEducationSchema.safeParse({
      startDate: START_DATE,
      endDate: START_DATE,
    });
    assert.equal(result.success, true);
  });

  test("rejects isCurrent true paired with endDate", () => {
    const result = updateEducationSchema.safeParse({
      isCurrent: true,
      endDate: END_DATE,
    });
    assert.deepEqual(messagesForField(result, "endDate"), [CONFLICT_MESSAGE]);
  });

  test("rejects isCurrent false when endDate is absent from payload", () => {
    const result = updateEducationSchema.safeParse({ isCurrent: false });
    assert.deepEqual(messagesForField(result, "endDate"), [REQUIRED_MESSAGE]);
  });

  test("rejects endDate before startDate when both are supplied", () => {
    const result = updateEducationSchema.safeParse({
      startDate: START_DATE,
      endDate: BEFORE_START_DATE,
    });
    assert.deepEqual(messagesForField(result, "endDate"), [
      BEFORE_START_MESSAGE,
    ]);
  });

  test("preserves UpdateEducationInput partial field types", () => {
    const patch: UpdateEducationInput = {
      endDate: END_DATE,
      isCurrent: false,
    };
    const result = updateEducationSchema.safeParse(patch);
    assert.equal(result.success, true);
  });

  test("rejects unknown keys in strict partial updates", () => {
    const result = updateEducationSchema.safeParse({
      endDate: END_DATE,
      unknownKey: 1,
    });
    assert.equal(result.success, false);
  });
});
