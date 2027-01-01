import assert from "node:assert/strict";
import { describe, test } from "node:test";
import type { z } from "zod";
import {
  createCertificationSchema,
  updateCertificationSchema,
  type CreateCertificationInput,
  type UpdateCertificationInput,
} from "../../src/validators/certification";

const ISSUE_DATE = "2024-01-01T00:00:00.000Z";
const EXPIRY_DATE = new Date("2026-01-01T00:00:00.000Z");
const BEFORE_ISSUE_DATE = "2023-01-01T00:00:00.000Z";

const REQUIRED_MESSAGE = "Expiry date is required when certification expires.";
const CONFLICT_MESSAGE =
  "Expiry date must be omitted when certification does not expire.";
const BEFORE_ISSUE_MESSAGE = "Expiry date cannot be before issue date.";

function baseCreate() {
  return {
    name: "AWS Certified Developer",
    issuingOrganization: "Amazon Web Services",
    issueDate: ISSUE_DATE,
    doesNotExpire: false,
  };
}

function messagesForField(
  result: z.ZodSafeParseResult<CreateCertificationInput | UpdateCertificationInput>,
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

describe("createCertificationSchema date policy", () => {
  test("accepts expiryDate after issueDate when doesNotExpire is false", () => {
    const result = createCertificationSchema.safeParse({
      ...baseCreate(),
      expiryDate: EXPIRY_DATE,
    });
    assert.equal(result.success, true);
    if (result.success) {
      assert.equal(result.data.expiryDate?.getTime(), EXPIRY_DATE.getTime());
      assert.equal(result.data.displayOrder, 0);
      assert.equal(result.data.isPublished, false);
    }
  });

  test("accepts expiryDate equal to issueDate", () => {
    const result = createCertificationSchema.safeParse({
      ...baseCreate(),
      expiryDate: ISSUE_DATE,
    });
    assert.equal(result.success, true);
  });

  test("accepts ISO string expiryDate via coercion", () => {
    const result = createCertificationSchema.safeParse({
      ...baseCreate(),
      expiryDate: EXPIRY_DATE.toISOString(),
    });
    assert.equal(result.success, true);
  });

  test("accepts doesNotExpire true with omitted expiryDate", () => {
    const result = createCertificationSchema.safeParse({
      ...baseCreate(),
      doesNotExpire: true,
    });
    assert.equal(result.success, true);
  });

  test("accepts doesNotExpire true with expiryDate explicitly undefined", () => {
    const result = createCertificationSchema.safeParse({
      ...baseCreate(),
      doesNotExpire: true,
      expiryDate: undefined,
    });
    assert.equal(result.success, true);
  });

  test("rejects missing expiryDate when doesNotExpire is false", () => {
    const result = createCertificationSchema.safeParse(baseCreate());
    assert.deepEqual(messagesForField(result, "expiryDate"), [REQUIRED_MESSAGE]);
  });

  test("rejects undefined expiryDate when doesNotExpire is false", () => {
    const result = createCertificationSchema.safeParse({
      ...baseCreate(),
      expiryDate: undefined,
    });
    assert.deepEqual(messagesForField(result, "expiryDate"), [REQUIRED_MESSAGE]);
  });

  test("rejects supplied expiryDate when doesNotExpire is true", () => {
    const result = createCertificationSchema.safeParse({
      ...baseCreate(),
      doesNotExpire: true,
      expiryDate: EXPIRY_DATE,
    });
    assert.ok(messagesForField(result, "expiryDate").includes(CONFLICT_MESSAGE));
  });

  test("rejects expiryDate equal to issueDate when doesNotExpire is true", () => {
    const result = createCertificationSchema.safeParse({
      ...baseCreate(),
      doesNotExpire: true,
      expiryDate: ISSUE_DATE,
    });
    assert.ok(messagesForField(result, "expiryDate").includes(CONFLICT_MESSAGE));
  });

  test("rejects expiryDate before issueDate", () => {
    const result = createCertificationSchema.safeParse({
      ...baseCreate(),
      expiryDate: BEFORE_ISSUE_DATE,
    });
    assert.deepEqual(messagesForField(result, "expiryDate"), [
      BEFORE_ISSUE_MESSAGE,
    ]);
  });

  test("rejects expiryDate before issueDate even when doesNotExpire is true", () => {
    const result = createCertificationSchema.safeParse({
      ...baseCreate(),
      doesNotExpire: true,
      expiryDate: BEFORE_ISSUE_DATE,
    });
    const messages = messagesForField(result, "expiryDate");
    assert.ok(messages.includes(CONFLICT_MESSAGE));
    assert.ok(messages.includes(BEFORE_ISSUE_MESSAGE));
  });

  test("coerces null expiryDate to epoch rather than treating it as omitted", () => {
    const expiringResult = createCertificationSchema.safeParse({
      ...baseCreate(),
      expiryDate: null,
    });
    assert.deepEqual(messagesForField(expiringResult, "expiryDate"), [
      BEFORE_ISSUE_MESSAGE,
    ]);

    const nonExpiringResult = createCertificationSchema.safeParse({
      ...baseCreate(),
      doesNotExpire: true,
      expiryDate: null,
    });
    assert.ok(
      messagesForField(nonExpiringResult, "expiryDate").includes(
        CONFLICT_MESSAGE
      )
    );
  });

  test("rejects invalid expiryDate string with field validation message", () => {
    const result = createCertificationSchema.safeParse({
      ...baseCreate(),
      expiryDate: "not-a-date",
    });
    assert.deepEqual(messagesForField(result, "expiryDate"), [
      "A valid expiry date is required",
    ]);
  });

  test("requires doesNotExpire boolean and rejects unknown keys", () => {
    const missingFlag = baseCreate() as Record<string, unknown>;
    delete missingFlag.doesNotExpire;
    const missingFlagResult = createCertificationSchema.safeParse(missingFlag);
    assert.equal(missingFlagResult.success, false);
    if (!missingFlagResult.success) {
      assert.ok(
        missingFlagResult.error.issues.some((issue) =>
          issue.path.includes("doesNotExpire")
        )
      );
    }

    const unknownKeyResult = createCertificationSchema.safeParse({
      ...baseCreate(),
      expiryDate: EXPIRY_DATE,
      unexpectedField: true,
    });
    assert.equal(unknownKeyResult.success, false);
  });
});

describe("updateCertificationSchema date policy", () => {
  test("accepts unrelated partial updates without requiring expiryDate", () => {
    const result = updateCertificationSchema.safeParse({
      name: "Updated certification name",
    });
    assert.equal(result.success, true);
  });

  test("accepts doesNotExpire true alone in a partial update", () => {
    const result = updateCertificationSchema.safeParse({ doesNotExpire: true });
    assert.equal(result.success, true);
  });

  test("accepts doesNotExpire false with expiryDate in the same payload", () => {
    const result = updateCertificationSchema.safeParse({
      doesNotExpire: false,
      expiryDate: EXPIRY_DATE,
    });
    assert.equal(result.success, true);
  });

  test("accepts expiryDate alone without doesNotExpire in the payload", () => {
    const result = updateCertificationSchema.safeParse({
      expiryDate: EXPIRY_DATE,
    });
    assert.equal(result.success, true);
  });

  test("accepts issueDate and expiryDate equal in a partial update", () => {
    const result = updateCertificationSchema.safeParse({
      issueDate: ISSUE_DATE,
      expiryDate: ISSUE_DATE,
    });
    assert.equal(result.success, true);
  });

  test("rejects doesNotExpire true paired with expiryDate", () => {
    const result = updateCertificationSchema.safeParse({
      doesNotExpire: true,
      expiryDate: EXPIRY_DATE,
    });
    assert.deepEqual(messagesForField(result, "expiryDate"), [CONFLICT_MESSAGE]);
  });

  test("rejects doesNotExpire false when expiryDate is absent from payload", () => {
    const result = updateCertificationSchema.safeParse({ doesNotExpire: false });
    assert.deepEqual(messagesForField(result, "expiryDate"), [REQUIRED_MESSAGE]);
  });

  test("rejects expiryDate before issueDate when both are supplied", () => {
    const result = updateCertificationSchema.safeParse({
      issueDate: ISSUE_DATE,
      expiryDate: BEFORE_ISSUE_DATE,
    });
    assert.deepEqual(messagesForField(result, "expiryDate"), [
      BEFORE_ISSUE_MESSAGE,
    ]);
  });

  test("preserves UpdateCertificationInput partial field types", () => {
    const patch: UpdateCertificationInput = {
      expiryDate: EXPIRY_DATE,
      doesNotExpire: false,
    };
    const result = updateCertificationSchema.safeParse(patch);
    assert.equal(result.success, true);
  });

  test("rejects unknown keys in strict partial updates", () => {
    const result = updateCertificationSchema.safeParse({
      expiryDate: EXPIRY_DATE,
      unknownKey: 1,
    });
    assert.equal(result.success, false);
  });
});
