import assert from "node:assert/strict";
import { after, before, beforeEach, describe, test } from "node:test";
import mongoose, { type HydratedDocument } from "mongoose";
import Experience from "../../src/models/Experience";
import type { IExperience } from "../../src/shared/types/experience";
import { startTestMongoServer } from "../helpers/mongo-server";
import {
  assertInvalidDocument,
  assertValidDocument,
} from "../helpers/validation";

const START_DATE = new Date("2022-01-10T00:00:00.000Z");
const END_DATE = new Date("2024-01-10T00:00:00.000Z");
const BEFORE_START_DATE = new Date("2021-01-10T00:00:00.000Z");

const BEFORE_START_MESSAGE = "End date cannot be before start date.";

function baseInput(): Record<string, unknown> {
  return {
    title: "Software Engineer",
    organization: "Acme Corp",
    type: "Full-time",
    description: "Built and maintained web applications.",
    responsibilities: ["Develop features"],
    startDate: START_DATE,
    endDate: END_DATE,
    isCurrent: false,
    createdBy: new mongoose.Types.ObjectId(),
    updatedBy: new mongoose.Types.ObjectId(),
  };
}

function buildDoc(
  overrides: Record<string, unknown> = {}
): HydratedDocument<IExperience> {
  return new Experience({
    ...baseInput(),
    ...overrides,
  } as Partial<IExperience>);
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

describe("Experience model date validation", () => {
  describe("document validation via validate()", () => {
    test("endDate later than startDate is valid", async () => {
      await assertValidDocument(buildDoc());
    });

    test("endDate equal to startDate is valid for either isCurrent value", async () => {
      await assertValidDocument(buildDoc({ isCurrent: false, endDate: START_DATE }));
      await assertValidDocument(buildDoc({ isCurrent: true, endDate: START_DATE }));
    });

    test("endDate earlier than startDate is invalid when isCurrent is false", async () => {
      const doc = buildDoc({ isCurrent: false, endDate: BEFORE_START_DATE });
      await assertInvalidDocument(doc, "endDate", BEFORE_START_MESSAGE);
      assert.equal(doc.endDate?.getTime(), BEFORE_START_DATE.getTime());
    });

    test("endDate earlier than startDate is invalid even when isCurrent is true", async () => {
      await assertInvalidDocument(
        buildDoc({ isCurrent: true, endDate: BEFORE_START_DATE }),
        "endDate",
        BEFORE_START_MESSAGE
      );
    });

    test("isCurrent true with omitted endDate key is valid", async () => {
      const input = baseInput();
      input.isCurrent = true;
      delete input.endDate;
      await assertValidDocument(new Experience(input as Partial<IExperience>));
    });

    test("isCurrent true with undefined endDate is valid", async () => {
      await assertValidDocument(buildDoc({ isCurrent: true, endDate: undefined }));
    });

    test("isCurrent true with null endDate is valid (treated as absent)", async () => {
      await assertValidDocument(buildDoc({ isCurrent: true, endDate: null }));
    });

    test("isCurrent true with a valid endDate is allowed", async () => {
      const doc = buildDoc({ isCurrent: true, endDate: END_DATE });
      await assertValidDocument(doc);
      assert.equal(doc.endDate?.getTime(), END_DATE.getTime());
    });

    test("isCurrent false with omitted endDate is valid (endDate optional regardless of flag)", async () => {
      await assertValidDocument(buildDoc({ isCurrent: false, endDate: undefined }));
      await assertValidDocument(buildDoc({ isCurrent: false, endDate: null }));
    });

    test("isCurrent defaults to false and allows omitted endDate", async () => {
      const input = baseInput();
      delete input.isCurrent;
      delete input.endDate;
      const doc = new Experience(input as Partial<IExperience>);
      await assertValidDocument(doc);
      assert.equal(doc.isCurrent, false);
    });
  });

  describe("persistence and update validation", () => {
    let mongoServer: Awaited<ReturnType<typeof startTestMongoServer>>;

    before(async () => {
      mongoServer = await startTestMongoServer();
    });

    after(async () => {
      await Experience.deleteMany({});
      await mongoServer.stop();
    });

    beforeEach(async () => {
      await Experience.deleteMany({});
    });

    test("save() persists valid documents with any allowed flag/date combination", async () => {
      const past = await buildDoc({
        isCurrent: false,
        endDate: END_DATE,
      }).save();
      const currentWithoutEnd = await buildDoc({
        title: "Senior Software Engineer",
        isCurrent: true,
        endDate: undefined,
      }).save();
      const currentWithEnd = await buildDoc({
        title: "Staff Software Engineer",
        isCurrent: true,
        endDate: END_DATE,
      }).save();

      assert.ok(past._id);
      assert.equal(currentWithoutEnd.endDate, undefined);
      assert.equal(currentWithEnd.endDate?.getTime(), END_DATE.getTime());
      assert.equal(await Experience.countDocuments({}), 3);
    });

    test("save() rejects invalid date order and does not persist the document", async () => {
      const doc = buildDoc({ endDate: BEFORE_START_DATE });

      await assert.rejects(doc.save(), (error: unknown) =>
        assertQueryValidationError(error, BEFORE_START_MESSAGE)
      );
      assert.equal(await Experience.countDocuments({}), 0);
    });

    test("Model.create() persists isCurrent true combined with a valid endDate", async () => {
      const created = await Experience.create(
        buildDoc({ isCurrent: true, endDate: END_DATE }).toObject()
      );

      const reloaded = await Experience.findById(created._id).lean();
      assert.equal(reloaded!.isCurrent, true);
      assert.equal(new Date(reloaded!.endDate!).getTime(), END_DATE.getTime());
    });

    test("document save() rejects updates that make endDate earlier than startDate", async () => {
      const saved = await buildDoc({ endDate: END_DATE }).save();

      saved.endDate = BEFORE_START_DATE;
      await assert.rejects(
        saved.save(),
        (error: unknown) => assertQueryValidationError(error, BEFORE_START_MESSAGE)
      );

      const persisted = await Experience.findById(saved._id).lean();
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

    test("document save() allows setting isCurrent true while endDate stays set", async () => {
      const saved = await buildDoc({ endDate: END_DATE }).save();

      saved.isCurrent = true;
      await saved.save();

      const reloaded = await Experience.findById(saved._id).lean();
      assert.equal(reloaded!.isCurrent, true);
      assert.equal(new Date(reloaded!.endDate!).getTime(), END_DATE.getTime());
    });

    test("document save() allows removing endDate regardless of isCurrent", async () => {
      const saved = await buildDoc({ endDate: END_DATE }).save();

      saved.isCurrent = false;
      saved.endDate = undefined;
      await saved.save();

      const reloaded = await Experience.findById(saved._id).lean();
      assert.equal(reloaded!.isCurrent, false);
      assert.equal(reloaded!.endDate, undefined);
    });

    test("findByIdAndUpdate with runValidators validates endDate against stored startDate", async () => {
      const saved = await buildDoc().save();

      await assert.rejects(
        Experience.findByIdAndUpdate(
          saved._id,
          { endDate: BEFORE_START_DATE },
          { runValidators: true }
        ),
        (error: unknown) => assertQueryValidationError(error, BEFORE_START_MESSAGE)
      );

      await Experience.findByIdAndUpdate(
        saved._id,
        { endDate: START_DATE },
        { runValidators: true }
      );

      const reloaded = await Experience.findById(saved._id).lean();
      assert.equal(new Date(reloaded!.endDate!).getTime(), START_DATE.getTime());
    });

    test("findByIdAndUpdate with runValidators allows isCurrent true with stored endDate", async () => {
      const saved = await buildDoc({ endDate: END_DATE }).save();

      await Experience.findByIdAndUpdate(
        saved._id,
        { isCurrent: true },
        { runValidators: true }
      );

      const reloaded = await Experience.findById(saved._id).lean();
      assert.equal(reloaded!.isCurrent, true);
      assert.equal(new Date(reloaded!.endDate!).getTime(), END_DATE.getTime());
    });

    test("findByIdAndUpdate with runValidators validates startDate against stored endDate", async () => {
      const saved = await buildDoc({ endDate: END_DATE }).save();

      await assert.rejects(
        Experience.findByIdAndUpdate(
          saved._id,
          { startDate: new Date("2025-01-01T00:00:00.000Z") },
          { runValidators: true }
        ),
        (error: unknown) => assertQueryValidationError(error, BEFORE_START_MESSAGE)
      );
    });

    test("findOneAndUpdate and updateOne with runValidators reject endDate before startDate", async () => {
      const saved = await buildDoc().save();

      await assert.rejects(
        Experience.findOneAndUpdate(
          { _id: saved._id },
          { $set: { isCurrent: true, endDate: BEFORE_START_DATE } },
          { runValidators: true }
        ),
        (error: unknown) => assertQueryValidationError(error, BEFORE_START_MESSAGE)
      );

      await assert.rejects(
        Experience.updateOne(
          { _id: saved._id },
          { $set: { endDate: BEFORE_START_DATE } },
          { runValidators: true }
        ),
        (error: unknown) => assertQueryValidationError(error, BEFORE_START_MESSAGE)
      );
    });

    test("explicit $set and $unset update with runValidators allows omitting endDate", async () => {
      const saved = await buildDoc({ endDate: END_DATE }).save();

      await Experience.findByIdAndUpdate(
        saved._id,
        { $set: { isCurrent: true }, $unset: { endDate: 1 } },
        { runValidators: true }
      );
      await Experience.findByIdAndUpdate(
        saved._id,
        { $set: { isCurrent: false }, $unset: { endDate: 1 } },
        { runValidators: true }
      );

      const reloaded = await Experience.findById(saved._id).lean();
      assert.equal(reloaded!.isCurrent, false);
      assert.equal(reloaded!.endDate, undefined);
    });

    test("update with runValidators treats explicit null endDate as absent", async () => {
      const saved = await buildDoc({ isCurrent: true, endDate: END_DATE }).save();

      await Experience.findByIdAndUpdate(
        saved._id,
        { endDate: null },
        { runValidators: true }
      );

      const reloaded = await Experience.findById(saved._id).lean();
      assert.equal(reloaded!.endDate, null);
    });

    test("updateMany with runValidators checks all matched documents against merged dates", async () => {
      await buildDoc({
        startDate: new Date("2020-01-01T00:00:00.000Z"),
        endDate: new Date("2024-01-01T00:00:00.000Z"),
      }).save();
      await buildDoc({
        title: "Engineering Lead",
        startDate: new Date("2021-06-01T00:00:00.000Z"),
        endDate: new Date("2025-06-01T00:00:00.000Z"),
      }).save();

      await assert.rejects(
        Experience.updateMany(
          {},
          { endDate: new Date("2020-06-01T00:00:00.000Z") },
          { runValidators: true }
        ),
        (error: unknown) => assertQueryValidationError(error, BEFORE_START_MESSAGE)
      );

      await Experience.updateMany(
        {},
        { endDate: new Date("2026-01-01T00:00:00.000Z") },
        { runValidators: true }
      );
      assert.equal(
        await Experience.countDocuments({
          endDate: new Date("2026-01-01T00:00:00.000Z"),
        }),
        2
      );
    });

    test("insertMany validates date consistency rules before inserting", async () => {
      await assert.rejects(
        Experience.insertMany([buildDoc({ endDate: BEFORE_START_DATE }).toObject()])
      );
      assert.equal(await Experience.countDocuments({}), 0);

      const inserted = await Experience.insertMany([
        buildDoc({ isCurrent: true, endDate: undefined }).toObject(),
        buildDoc({ title: "Part-time role", isCurrent: false }).toObject(),
      ]);
      assert.equal(inserted.length, 2);
    });

    test("upsert with runValidators validates date order and allows optional endDate", async () => {
      const input = baseInput();
      const filter = {
        title: String(input.title),
        organization: String(input.organization),
      };

      await assert.rejects(
        Experience.updateOne(
          filter,
          { $set: { ...input, isCurrent: false, endDate: BEFORE_START_DATE } },
          { runValidators: true, upsert: true }
        ),
        (error: unknown) => assertQueryValidationError(error, BEFORE_START_MESSAGE)
      );
      assert.equal(await Experience.countDocuments({}), 0);

      await Experience.updateOne(
        filter,
        {
          $set: { ...input, isCurrent: true, endDate: END_DATE },
        },
        { runValidators: true, upsert: true }
      );
      assert.equal(await Experience.countDocuments({}), 1);
    });

    test("findOneAndReplace with runValidators validates full replacement dates", async () => {
      const saved = await buildDoc({ endDate: END_DATE }).save();

      await assert.rejects(
        Experience.findOneAndReplace(
          { _id: saved._id },
          { ...baseInput(), endDate: BEFORE_START_DATE },
          { runValidators: true }
        ),
        (error: unknown) => assertQueryValidationError(error, BEFORE_START_MESSAGE)
      );

      await Experience.findOneAndReplace(
        { _id: saved._id },
        { ...baseInput(), isCurrent: true, endDate: END_DATE },
        { runValidators: true }
      );

      const reloaded = await Experience.findById(saved._id).lean();
      assert.equal(reloaded!.isCurrent, true);
      assert.equal(new Date(reloaded!.endDate!).getTime(), END_DATE.getTime());
    });

    test("findOneAndUpdate with sort validates the document matched by sort order", async () => {
      await buildDoc({
        startDate: new Date("2020-01-01T00:00:00.000Z"),
        endDate: new Date("2026-01-01T00:00:00.000Z"),
      }).save();
      await buildDoc({
        title: "Later role",
        startDate: new Date("2025-06-01T00:00:00.000Z"),
        endDate: new Date("2026-06-01T00:00:00.000Z"),
      }).save();

      await Experience.findOneAndUpdate(
        {},
        { endDate: new Date("2025-01-01T00:00:00.000Z") },
        { runValidators: true, sort: { startDate: 1 } }
      );

      await assert.rejects(
        Experience.findOneAndUpdate(
          {},
          { endDate: new Date("2025-01-01T00:00:00.000Z") },
          { runValidators: true, sort: { startDate: -1 } }
        ),
        (error: unknown) => assertQueryValidationError(error, BEFORE_START_MESSAGE)
      );
    });
  });
});
