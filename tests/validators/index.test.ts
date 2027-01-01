import assert from "node:assert/strict";
import { describe, test } from "node:test";
import * as rootValidators from "../../src/validators/index";
import * as certificationValidators from "../../src/validators/certification/index";
import * as educationValidators from "../../src/validators/education/index";
import * as experienceValidators from "../../src/validators/experience/index";

describe("validator barrel exports", () => {
  test("root and domain barrels load without import-time refinement errors", () => {
    const expectedKeys = [
      "createCertificationSchema",
      "updateCertificationSchema",
      "createEducationSchema",
      "updateEducationSchema",
      "createExperienceSchema",
      "updateExperienceSchema",
    ] as const;

    for (const key of expectedKeys) {
      assert.equal(typeof rootValidators[key], "object", `${key} in root barrel`);
    }

    assert.equal(certificationValidators.createCertificationSchema, rootValidators.createCertificationSchema);
    assert.equal(certificationValidators.updateCertificationSchema, rootValidators.updateCertificationSchema);
    assert.equal(educationValidators.createEducationSchema, rootValidators.createEducationSchema);
    assert.equal(educationValidators.updateEducationSchema, rootValidators.updateEducationSchema);
    assert.equal(experienceValidators.createExperienceSchema, rootValidators.createExperienceSchema);
    assert.equal(experienceValidators.updateExperienceSchema, rootValidators.updateExperienceSchema);
  });
});
