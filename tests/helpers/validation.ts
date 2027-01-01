import assert from "node:assert/strict";
import mongoose, { type Document } from "mongoose";

export async function assertValidDocument(doc: Document): Promise<void> {
  await doc.validate();
}

export async function assertInvalidDocument(
  doc: Document,
  path: string,
  expectedMessage: string
): Promise<void> {
  await assert.rejects(doc.validate(), (error: unknown) => {
    assert.ok(
      error instanceof mongoose.Error.ValidationError,
      `Expected ValidationError, received ${String(error)}`
    );
    const fieldError = error.errors[path];
    assert.ok(
      fieldError,
      `Expected error on "${path}", received paths: ${Object.keys(error.errors).join(", ")}`
    );
    assert.equal(fieldError.message, expectedMessage);
    assert.equal(fieldError.path, path);
    return true;
  });
}
