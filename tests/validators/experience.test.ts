import assert from "node:assert/strict";
import { describe, test } from "node:test";
import type { z } from "zod";
import {
  createExperienceSchema,
  updateExperienceSchema,
  type CreateExperienceInput,
  type UpdateExperienceInput,
} from "../../src/validators/experience";

const START_DATE = "2022-01-10T00:00:00.000Z";
const END_DATE = new Date("2024-01-10T00:00:00.000Z");
const BEFORE_START_DATE = "2021-01-10T00:00:00.000Z";

const BEFORE_START_MESSAGE = "End date cannot be before start date.";

function baseCreate() {
  return {
    title: "Software Engineer",
    organization: "Acme Corp",
    type: "Full-time",
    description: "Built and maintained web applications.",
    responsibilities: ["Develop features"],
    startDate: START_DATE,
    isCurrent: true,
  };
}

function messagesForField(
  result: z.ZodSafeParseResult<CreateExperienceInput | UpdateExperienceInput>,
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

describe("createExperienceSchema date policy", () => {
  test("accepts isCurrent true with omitted endDate", () => {
    const result = createExperienceSchema.safeParse(baseCreate());
    assert.equal(result.success, true);
    if (result.success) {
      assert.equal(result.data.endDate, undefined);
      assert.equal(result.data.displayOrder, 0);
      assert.deepEqual(result.data.technologies, []);
    }
  });

  test("accepts isCurrent true with endDate after startDate", () => {
    const result = createExperienceSchema.safeParse({
      ...baseCreate(),
      endDate: END_DATE,
    });
    assert.equal(result.success, true);
  });

  test("accepts isCurrent true with endDate equal to startDate", () => {
    const result = createExperienceSchema.safeParse({
      ...baseCreate(),
      endDate: START_DATE,
    });
    assert.equal(result.success, true);
  });

  test("accepts isCurrent false with omitted endDate", () => {
    const result = createExperienceSchema.safeParse({
      ...baseCreate(),
      isCurrent: false,
    });
    assert.equal(result.success, true);
  });

  test("accepts isCurrent false with endDate after startDate", () => {
    const result = createExperienceSchema.safeParse({
      ...baseCreate(),
      isCurrent: false,
      endDate: END_DATE.toISOString(),
    });
    assert.equal(result.success, true);
  });

  test("accepts endDate explicitly undefined regardless of isCurrent", () => {
    const currentResult = createExperienceSchema.safeParse({
      ...baseCreate(),
      endDate: undefined,
    });
    const pastResult = createExperienceSchema.safeParse({
      ...baseCreate(),
      isCurrent: false,
      endDate: undefined,
    });
    assert.equal(currentResult.success, true);
    assert.equal(pastResult.success, true);
  });

  test("rejects endDate before startDate when isCurrent is false", () => {
    const result = createExperienceSchema.safeParse({
      ...baseCreate(),
      isCurrent: false,
      endDate: BEFORE_START_DATE,
    });
    assert.deepEqual(messagesForField(result, "endDate"), [
      BEFORE_START_MESSAGE,
    ]);
  });

  test("rejects endDate before startDate when isCurrent is true", () => {
    const result = createExperienceSchema.safeParse({
      ...baseCreate(),
      endDate: BEFORE_START_DATE,
    });
    assert.deepEqual(messagesForField(result, "endDate"), [
      BEFORE_START_MESSAGE,
    ]);
  });

  test("coerces null endDate to epoch and flags it as before startDate", () => {
    const result = createExperienceSchema.safeParse({
      ...baseCreate(),
      endDate: null,
    });
    assert.deepEqual(messagesForField(result, "endDate"), [
      BEFORE_START_MESSAGE,
    ]);
  });

  test("rejects invalid endDate string and unknown keys", () => {
    const invalidDate = createExperienceSchema.safeParse({
      ...baseCreate(),
      endDate: "not-a-date",
    });
    assert.deepEqual(messagesForField(invalidDate, "endDate"), [
      "A valid end date is required",
    ]);

    const unknownKey = createExperienceSchema.safeParse({
      ...baseCreate(),
      unexpectedField: true,
    });
    assert.equal(unknownKey.success, false);
  });
});

describe("updateExperienceSchema date policy", () => {
  test("accepts unrelated partial updates without requiring endDate", () => {
    const result = updateExperienceSchema.safeParse({ title: "Staff Engineer" });
    assert.equal(result.success, true);
  });

  test("accepts isCurrent true alone without endDate", () => {
    const result = updateExperienceSchema.safeParse({ isCurrent: true });
    assert.equal(result.success, true);
  });

  test("accepts isCurrent false alone without endDate", () => {
    const result = updateExperienceSchema.safeParse({ isCurrent: false });
    assert.equal(result.success, true);
  });

  test("accepts isCurrent true combined with endDate in the payload", () => {
    const result = updateExperienceSchema.safeParse({
      isCurrent: true,
      endDate: END_DATE,
    });
    assert.equal(result.success, true);
  });

  test("accepts startDate and endDate equal in a partial update", () => {
    const result = updateExperienceSchema.safeParse({
      startDate: START_DATE,
      endDate: START_DATE,
    });
    assert.equal(result.success, true);
  });

  test("rejects endDate before startDate when both are supplied", () => {
    const result = updateExperienceSchema.safeParse({
      startDate: START_DATE,
      endDate: BEFORE_START_DATE,
      isCurrent: true,
    });
    assert.deepEqual(messagesForField(result, "endDate"), [
      BEFORE_START_MESSAGE,
    ]);
  });

  test("preserves UpdateExperienceInput partial field types", () => {
    const patch: UpdateExperienceInput = {
      endDate: END_DATE,
      isCurrent: true,
    };
    const result = updateExperienceSchema.safeParse(patch);
    assert.equal(result.success, true);
  });

  test("rejects unknown keys in strict partial updates", () => {
    const result = updateExperienceSchema.safeParse({
      endDate: END_DATE,
      unknownKey: 1,
    });
    assert.equal(result.success, false);
  });
});
