import assert from "node:assert/strict";
import { after, before, beforeEach, describe, test } from "node:test";
import mongoose, { type HydratedDocument } from "mongoose";
import Education from "../../src/models/Education";
import type { IEducation } from "../../src/shared/types/education";
import { startTestMongoServer } from "../helpers/mongo-server";
import {
  assertInvalidDocument,
  assertValidDocument,
} from "../helpers/validation";

const START_DATE = new Date("2020-09-01T00:00:00.000Z");
const END_DATE = new Date("2024-06-01T00:00:00.000Z");
const BEFORE_START_DATE = new Date("2019-06-01T00:00:00.000Z");

const REQUIRED_END_MESSAGE = "End date is required when education is not current.";
const BEFORE_START_MESSAGE = "End date cannot be before start date.";
const CURRENT_MESSAGE = "End date must be omitted when education is current.";

function baseInput(): Record<string, unknown> {
  return {
    institution: "University of Nairobi",
    qualification: "BSc Computer Science",
    fieldOfStudy: "Computer Science",
    startDate: START_DATE,
    endDate: END_DATE,
    isCurrent: false,
    createdBy: new mongoose.Types.ObjectId(),
    updatedBy: new mongoose.Types.ObjectId(),
  };
}

function buildDoc(
  overrides: Record<string, unknown> = {}
): HydratedDocument<IEducation> {
  return new Education({
    ...baseInput(),
    ...overrides,
  } as Partial<IEducation>);
}

function assertQueryValidationError(
  error: unknown,
  expectedMessage: string
): boolean {
  assert.ok(
    error instanceof mongoose.Error.ValidationError,
    `Expected ValidationError, received ${String(error)}`
  );
  const fieldError = error.errors.endDate;
  assert.ok(fieldError, "Expected validation error on endDate");
  assert.equal(fieldError.message, expectedMessage);
  assert.equal(fieldError.path, "endDate");
  return true;
}

describe("Education model date validation", () => {
  describe("document validation via validate()", () => {
    test("endDate later than startDate is valid", async () => {
      await assertValidDocument(buildDoc());
    });

    test("endDate equal to startDate is valid", async () => {
      await assertValidDocument(buildDoc({ endDate: START_DATE }));
    });

    test("endDate earlier than startDate is invalid", async () => {
      const doc = buildDoc({ endDate: BEFORE_START_DATE });
      await assertInvalidDocument(doc, "endDate", BEFORE_START_MESSAGE);
      assert.equal(doc.endDate?.getTime(), BEFORE_START_DATE.getTime());
    });

    test("endDate earlier than startDate is invalid even when isCurrent is true", async () => {
      await assert.rejects(
        buildDoc({ isCurrent: true, endDate: BEFORE_START_DATE }).validate(),
        mongoose.Error.ValidationError
      );
    });

    test("isCurrent true with omitted endDate key is valid", async () => {
      const input = baseInput();
      input.isCurrent = true;
      delete input.endDate;
      await assertValidDocument(new Education(input as Partial<IEducation>));
    });

    test("isCurrent true with undefined endDate is valid", async () => {
      await assertValidDocument(buildDoc({ isCurrent: true, endDate: undefined }));
    });

    test("isCurrent true with null endDate is valid (treated as absent)", async () => {
      await assertValidDocument(buildDoc({ isCurrent: true, endDate: null }));
    });

    test("isCurrent true with an endDate is invalid", async () => {
      const doc = buildDoc({ isCurrent: true, endDate: END_DATE });
      await assertInvalidDocument(doc, "endDate", CURRENT_MESSAGE);
      assert.equal(doc.endDate?.getTime(), END_DATE.getTime());
    });

    test("isCurrent true with endDate equal to startDate is still invalid", async () => {
      await assertInvalidDocument(
        buildDoc({ isCurrent: true, endDate: START_DATE }),
        "endDate",
        CURRENT_MESSAGE
      );
    });

    test("isCurrent false with omitted endDate key is invalid", async () => {
      const input = baseInput();
      delete input.endDate;
      const doc = new Education(input as Partial<IEducation>);
      await assertInvalidDocument(doc, "endDate", REQUIRED_END_MESSAGE);
      assert.equal(doc.endDate, undefined);
    });

    test("isCurrent false with undefined endDate is invalid", async () => {
      await assertInvalidDocument(
        buildDoc({ isCurrent: false, endDate: undefined }),
        "endDate",
        REQUIRED_END_MESSAGE
      );
    });

    test("isCurrent false with null endDate is invalid (treated as absent)", async () => {
      await assertInvalidDocument(
        buildDoc({ isCurrent: false, endDate: null }),
        "endDate",
        REQUIRED_END_MESSAGE
      );
    });

    test("isCurrent defaults to false and requires endDate when omitted", async () => {
      const input = baseInput();
      delete input.isCurrent;
      delete input.endDate;
      const doc = new Education(input as Partial<IEducation>);
      await assertInvalidDocument(doc, "endDate", REQUIRED_END_MESSAGE);
      assert.equal(doc.isCurrent, false);

      const rest = baseInput();
      delete rest.isCurrent;
      const withEndDate = new Education(rest as Partial<IEducation>);
      await assertValidDocument(withEndDate);
      assert.equal(withEndDate.isCurrent, false);
    });
  });

  describe("persistence and update validation", () => {
    let mongoServer: Awaited<ReturnType<typeof startTestMongoServer>>;

    before(async () => {
      mongoServer = await startTestMongoServer();
    });

    after(async () => {
      await Education.deleteMany({});
      await mongoServer.stop();
    });

    beforeEach(async () => {
      await Education.deleteMany({});
    });

    test("save() persists valid completed and current education documents", async () => {
      const completed = await buildDoc({
        isCurrent: false,
        endDate: END_DATE,
      }).save();
      const ongoing = await buildDoc({
        qualification: "MSc Software Engineering",
        isCurrent: true,
        endDate: undefined,
      }).save();

      assert.ok(completed._id);
      assert.equal(ongoing.endDate, undefined);
      assert.equal(await Education.countDocuments({}), 2);
    });

    test("save() rejects invalid date order and does not persist the document", async () => {
      const doc = buildDoc({ endDate: BEFORE_START_DATE });

      await assert.rejects(doc.save(), (error: unknown) =>
        assertQueryValidationError(error, BEFORE_START_MESSAGE)
      );
      assert.equal(await Education.countDocuments({}), 0);
    });

    test("Model.create() rejects isCurrent true combined with endDate", async () => {
      await assert.rejects(
        Education.create(buildDoc({ isCurrent: true, endDate: END_DATE }).toObject()),
        (error: unknown) => assertQueryValidationError(error, CURRENT_MESSAGE)
      );
      assert.equal(await Education.countDocuments({}), 0);
    });

    test("Model.create() rejects isCurrent false without endDate", async () => {
      await assert.rejects(
        Education.create(
          buildDoc({ isCurrent: false, endDate: undefined }).toObject()
        ),
        (error: unknown) => assertQueryValidationError(error, REQUIRED_END_MESSAGE)
      );
      assert.equal(await Education.countDocuments({}), 0);
    });

    test("document save() rejects updates that make endDate earlier than startDate", async () => {
      const saved = await buildDoc({ endDate: END_DATE }).save();

      saved.endDate = BEFORE_START_DATE;
      await assert.rejects(
        saved.save(),
        (error: unknown) => assertQueryValidationError(error, BEFORE_START_MESSAGE)
      );

      const persisted = await Education.findById(saved._id).lean();
      assert.equal(new Date(persisted!.endDate!).getTime(), END_DATE.getTime());
    });

    test("document save() rejects startDate updates that exceed existing endDate", async () => {
      const saved = await buildDoc({ endDate: END_DATE }).save();

      saved.startDate = new Date("2025-01-01T00:00:00.000Z");
      await assert.rejects(
        saved.save(),
        (error: unknown) => assertQueryValidationError(error, BEFORE_START_MESSAGE)
      );
    });

    test("document save() rejects setting isCurrent true while endDate is set", async () => {
      const saved = await buildDoc({ endDate: END_DATE }).save();

      saved.isCurrent = true;
      await assert.rejects(
        saved.save(),
        (error: unknown) => assertQueryValidationError(error, CURRENT_MESSAGE)
      );
    });

    test("document save() rejects setting isCurrent false when endDate is missing", async () => {
      const saved = await buildDoc({ isCurrent: true, endDate: undefined }).save();

      saved.isCurrent = false;
      await assert.rejects(
        saved.save(),
        (error: unknown) => assertQueryValidationError(error, REQUIRED_END_MESSAGE)
      );

      const reloaded = await Education.findById(saved._id).lean();
      assert.equal(reloaded!.isCurrent, true);
    });

    test("document save() allows removing endDate when marking education as current", async () => {
      const saved = await buildDoc({ endDate: END_DATE }).save();

      saved.isCurrent = true;
      saved.endDate = undefined;
      await saved.save();

      const reloaded = await Education.findById(saved._id).lean();
      assert.equal(reloaded!.isCurrent, true);
      assert.equal(reloaded!.endDate, undefined);
    });

    test("findByIdAndUpdate with runValidators validates endDate against stored startDate", async () => {
      const saved = await buildDoc().save();

      await assert.rejects(
        Education.findByIdAndUpdate(
          saved._id,
          { endDate: BEFORE_START_DATE },
          { runValidators: true }
        ),
        (error: unknown) => assertQueryValidationError(error, BEFORE_START_MESSAGE)
      );

      await Education.findByIdAndUpdate(
        saved._id,
        { endDate: START_DATE },
        { runValidators: true }
      );

      const reloaded = await Education.findById(saved._id).lean();
      assert.equal(new Date(reloaded!.endDate!).getTime(), START_DATE.getTime());
    });

    test("findByIdAndUpdate with runValidators validates isCurrent against stored endDate", async () => {
      const saved = await buildDoc({ endDate: END_DATE }).save();

      await assert.rejects(
        Education.findByIdAndUpdate(
          saved._id,
          { isCurrent: true },
          { runValidators: true }
        ),
        (error: unknown) => assertQueryValidationError(error, CURRENT_MESSAGE)
      );

      const reloaded = await Education.findById(saved._id).lean();
      assert.equal(reloaded!.isCurrent, false);
      assert.ok(reloaded!.endDate);
    });

    test("findByIdAndUpdate with runValidators rejects isCurrent false when stored endDate is absent", async () => {
      const saved = await buildDoc({ isCurrent: true, endDate: undefined }).save();

      await assert.rejects(
        Education.findByIdAndUpdate(
          saved._id,
          { isCurrent: false },
          { runValidators: true }
        ),
        (error: unknown) => assertQueryValidationError(error, REQUIRED_END_MESSAGE)
      );

      const reloaded = await Education.findById(saved._id).lean();
      assert.equal(reloaded!.isCurrent, true);
    });

    test("findByIdAndUpdate with runValidators validates startDate against stored endDate", async () => {
      const saved = await buildDoc({ endDate: END_DATE }).save();

      await assert.rejects(
        Education.findByIdAndUpdate(
          saved._id,
          { startDate: new Date("2025-01-01T00:00:00.000Z") },
          { runValidators: true }
        ),
        (error: unknown) => assertQueryValidationError(error, BEFORE_START_MESSAGE)
      );
    });

    test("findOneAndUpdate and updateOne with runValidators reject invalid flag/date combinations", async () => {
      const saved = await buildDoc().save();

      await assert.rejects(
        Education.findOneAndUpdate(
          { _id: saved._id },
          { $set: { isCurrent: true, endDate: END_DATE } },
          { runValidators: true }
        ),
        (error: unknown) => assertQueryValidationError(error, CURRENT_MESSAGE)
      );

      await assert.rejects(
        Education.updateOne(
          { _id: saved._id },
          { $set: { endDate: BEFORE_START_DATE } },
          { runValidators: true }
        ),
        (error: unknown) => assertQueryValidationError(error, BEFORE_START_MESSAGE)
      );
    });

    test("explicit $set and $unset update with runValidators requires flag and date consistency", async () => {
      const saved = await buildDoc({ endDate: END_DATE }).save();

      await assert.rejects(
        Education.findByIdAndUpdate(
          saved._id,
          { $unset: { endDate: 1 } },
          { runValidators: true }
        ),
        (error: unknown) => assertQueryValidationError(error, REQUIRED_END_MESSAGE)
      );

      await Education.findByIdAndUpdate(
        saved._id,
        { $set: { isCurrent: true }, $unset: { endDate: 1 } },
        { runValidators: true }
      );

      const reloaded = await Education.findById(saved._id).lean();
      assert.equal(reloaded!.isCurrent, true);
      assert.equal(reloaded!.endDate, undefined);
    });

    test("update with runValidators treats explicit null endDate as absent", async () => {
      const current = await buildDoc({ isCurrent: true, endDate: undefined }).save();

      await Education.findByIdAndUpdate(
        current._id,
        { endDate: null },
        { runValidators: true }
      );

      const reloadedCurrent = await Education.findById(current._id).lean();
      assert.equal(reloadedCurrent!.endDate, null);

      const completed = await buildDoc({
        qualification: "MSc Data Science",
        isCurrent: false,
        endDate: END_DATE,
      }).save();

      await assert.rejects(
        Education.findByIdAndUpdate(
          completed._id,
          { endDate: null },
          { runValidators: true }
        ),
        (error: unknown) => assertQueryValidationError(error, REQUIRED_END_MESSAGE)
      );
    });

    test("updateMany with runValidators checks all matched documents against merged dates", async () => {
      await buildDoc({
        startDate: new Date("2020-01-01T00:00:00.000Z"),
        endDate: new Date("2024-01-01T00:00:00.000Z"),
      }).save();
      await buildDoc({
        qualification: "MSc Data Science",
        startDate: new Date("2021-06-01T00:00:00.000Z"),
        endDate: new Date("2025-06-01T00:00:00.000Z"),
      }).save();

      await assert.rejects(
        Education.updateMany(
          {},
          { endDate: new Date("2020-06-01T00:00:00.000Z") },
          { runValidators: true }
        ),
        (error: unknown) => assertQueryValidationError(error, BEFORE_START_MESSAGE)
      );

      await Education.updateMany(
        {},
        { endDate: new Date("2026-01-01T00:00:00.000Z") },
        { runValidators: true }
      );
      assert.equal(
        await Education.countDocuments({
          endDate: new Date("2026-01-01T00:00:00.000Z"),
        }),
        2
      );
    });

    test("updateMany with runValidators rejects when any matched document lacks required endDate", async () => {
      await buildDoc({
        qualification: "Ongoing PhD",
        isCurrent: true,
        endDate: undefined,
      }).save();
      await buildDoc({
        qualification: "Completed MSc",
        isCurrent: false,
        endDate: END_DATE,
      }).save();

      await assert.rejects(
        Education.updateMany({}, { isCurrent: false }, { runValidators: true }),
        (error: unknown) => assertQueryValidationError(error, REQUIRED_END_MESSAGE)
      );

      assert.equal(await Education.countDocuments({ isCurrent: true }), 1);
    });

    test("insertMany validates date consistency rules before inserting", async () => {
      await assert.rejects(
        Education.insertMany([buildDoc({ endDate: BEFORE_START_DATE }).toObject()])
      );
      await assert.rejects(
        Education.insertMany([
          buildDoc({ isCurrent: false, endDate: undefined }).toObject(),
        ])
      );
      assert.equal(await Education.countDocuments({}), 0);
    });

    test("upsert with runValidators validates required and forbidden endDate", async () => {
      const input = baseInput();

      await assert.rejects(
        Education.updateOne(
          { institution: String(input.institution) },
          { $set: { ...input, isCurrent: true, endDate: END_DATE } },
          { runValidators: true, upsert: true }
        ),
        (error: unknown) => assertQueryValidationError(error, CURRENT_MESSAGE)
      );

      await assert.rejects(
        Education.updateOne(
          { institution: String(input.institution) },
          { $set: { ...input, isCurrent: false, endDate: undefined } },
          { runValidators: true, upsert: true }
        ),
        (error: unknown) => assertQueryValidationError(error, REQUIRED_END_MESSAGE)
      );

      const withoutFlag = { ...input };
      delete withoutFlag.isCurrent;
      delete withoutFlag.endDate;
      await assert.rejects(
        Education.updateOne(
          { institution: String(input.institution) },
          { $set: withoutFlag },
          { runValidators: true, upsert: true }
        ),
        (error: unknown) => assertQueryValidationError(error, REQUIRED_END_MESSAGE)
      );

      assert.equal(await Education.countDocuments({}), 0);

      await Education.updateOne(
        { institution: String(input.institution) },
        {
          $set: { ...input, isCurrent: true },
          $unset: { endDate: 1 },
        },
        { runValidators: true, upsert: true }
      );
      assert.equal(await Education.countDocuments({}), 1);
    });

    test("findOneAndReplace with runValidators validates full replacement without merging dates", async () => {
      const saved = await buildDoc({ endDate: END_DATE }).save();

      await assert.rejects(
        Education.findOneAndReplace(
          { _id: saved._id },
          { ...baseInput(), isCurrent: true, endDate: END_DATE },
          { runValidators: true }
        ),
        (error: unknown) => assertQueryValidationError(error, CURRENT_MESSAGE)
      );

      await assert.rejects(
        Education.findOneAndReplace(
          { _id: saved._id },
          { ...baseInput(), isCurrent: false, endDate: undefined },
          { runValidators: true }
        ),
        (error: unknown) => assertQueryValidationError(error, REQUIRED_END_MESSAGE)
      );

      await Education.findOneAndReplace(
        { _id: saved._id },
        { ...baseInput(), isCurrent: true, endDate: undefined },
        { runValidators: true }
      );

      const reloaded = await Education.findById(saved._id).lean();
      assert.equal(reloaded!.isCurrent, true);
      assert.equal(reloaded!.endDate, undefined);
    });

    test("findOneAndUpdate with sort validates the document matched by sort order", async () => {
      await buildDoc({
        startDate: new Date("2020-01-01T00:00:00.000Z"),
        endDate: new Date("2026-01-01T00:00:00.000Z"),
      }).save();
      await buildDoc({
        institution: "Later institution",
        startDate: new Date("2025-06-01T00:00:00.000Z"),
        endDate: new Date("2026-06-01T00:00:00.000Z"),
      }).save();

      await Education.findOneAndUpdate(
        {},
        { endDate: new Date("2025-01-01T00:00:00.000Z") },
        { runValidators: true, sort: { startDate: 1 } }
      );

      await assert.rejects(
        Education.findOneAndUpdate(
          {},
          { endDate: new Date("2025-01-01T00:00:00.000Z") },
          { runValidators: true, sort: { startDate: -1 } }
        ),
        (error: unknown) => assertQueryValidationError(error, BEFORE_START_MESSAGE)
      );
    });
  });
});
