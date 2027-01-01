import assert from "node:assert/strict";
import { after, before, beforeEach, describe, test } from "node:test";
import mongoose, { type HydratedDocument } from "mongoose";
import Certification from "../../src/models/Certification";
import type { ICertification } from "../../src/shared/types/certification";
import { startTestMongoServer } from "../helpers/mongo-server";
import {
  assertInvalidDocument,
  assertValidDocument,
} from "../helpers/validation";

const ISSUE_DATE = new Date("2024-01-01T00:00:00.000Z");
const EXPIRY_DATE = new Date("2026-01-01T00:00:00.000Z");
const BEFORE_ISSUE_DATE = new Date("2023-01-01T00:00:00.000Z");

const REQUIRED_EXPIRY_MESSAGE =
  "Expiry date is required when certification expires.";
const BEFORE_ISSUE_MESSAGE = "Expiry date cannot be before issue date.";
const NON_EXPIRING_MESSAGE =
  "Expiry date must be omitted when certification does not expire.";

function baseInput(): Record<string, unknown> {
  return {
    name: "AWS Certified Developer",
    issuingOrganization: "Amazon Web Services",
    issueDate: ISSUE_DATE,
    expiryDate: EXPIRY_DATE,
    doesNotExpire: false,
    createdBy: new mongoose.Types.ObjectId(),
    updatedBy: new mongoose.Types.ObjectId(),
  };
}

function buildDoc(
  overrides: Record<string, unknown> = {}
): HydratedDocument<ICertification> {
  return new Certification({
    ...baseInput(),
    ...overrides,
  } as Partial<ICertification>);
}

function assertQueryValidationError(
  error: unknown,
  expectedMessage: string
): boolean {
  assert.ok(
    error instanceof mongoose.Error.ValidationError,
    `Expected ValidationError, received ${String(error)}`
  );
  const fieldError = error.errors.expiryDate;
  assert.ok(fieldError, "Expected validation error on expiryDate");
  assert.equal(fieldError.message, expectedMessage);
  assert.equal(fieldError.path, "expiryDate");
  return true;
}

describe("Certification model date validation", () => {
  describe("document validation via validate()", () => {
    test("expiryDate later than issueDate is valid", async () => {
      await assertValidDocument(buildDoc());
    });

    test("expiryDate equal to issueDate is valid", async () => {
      await assertValidDocument(buildDoc({ expiryDate: ISSUE_DATE }));
    });

    test("expiryDate earlier than issueDate is invalid", async () => {
      const doc = buildDoc({ expiryDate: BEFORE_ISSUE_DATE });
      await assertInvalidDocument(doc, "expiryDate", BEFORE_ISSUE_MESSAGE);
      assert.equal(doc.expiryDate?.getTime(), BEFORE_ISSUE_DATE.getTime());
    });

    test("expiryDate earlier than issueDate is invalid even when doesNotExpire is true", async () => {
      await assert.rejects(
        buildDoc({ doesNotExpire: true, expiryDate: BEFORE_ISSUE_DATE }).validate(),
        mongoose.Error.ValidationError
      );
    });

    test("doesNotExpire true with omitted expiryDate key is valid", async () => {
      const input = baseInput();
      input.doesNotExpire = true;
      delete input.expiryDate;
      await assertValidDocument(new Certification(input as Partial<ICertification>));
    });

    test("doesNotExpire true with undefined expiryDate is valid", async () => {
      await assertValidDocument(
        buildDoc({ doesNotExpire: true, expiryDate: undefined })
      );
    });

    test("doesNotExpire true with null expiryDate is valid (treated as absent)", async () => {
      await assertValidDocument(
        buildDoc({ doesNotExpire: true, expiryDate: null })
      );
    });

    test("doesNotExpire true with an expiryDate is invalid", async () => {
      const doc = buildDoc({ doesNotExpire: true, expiryDate: EXPIRY_DATE });
      await assertInvalidDocument(doc, "expiryDate", NON_EXPIRING_MESSAGE);
      assert.equal(doc.expiryDate?.getTime(), EXPIRY_DATE.getTime());
    });

    test("doesNotExpire true with expiryDate equal to issueDate is still invalid", async () => {
      await assertInvalidDocument(
        buildDoc({ doesNotExpire: true, expiryDate: ISSUE_DATE }),
        "expiryDate",
        NON_EXPIRING_MESSAGE
      );
    });

    test("doesNotExpire false with omitted expiryDate key is invalid", async () => {
      const input = baseInput();
      delete input.expiryDate;
      const doc = new Certification(input as Partial<ICertification>);
      await assertInvalidDocument(doc, "expiryDate", REQUIRED_EXPIRY_MESSAGE);
      assert.equal(doc.expiryDate, undefined);
    });

    test("doesNotExpire false with undefined expiryDate is invalid", async () => {
      await assertInvalidDocument(
        buildDoc({ doesNotExpire: false, expiryDate: undefined }),
        "expiryDate",
        REQUIRED_EXPIRY_MESSAGE
      );
    });

    test("doesNotExpire false with null expiryDate is invalid (treated as absent)", async () => {
      await assertInvalidDocument(
        buildDoc({ doesNotExpire: false, expiryDate: null }),
        "expiryDate",
        REQUIRED_EXPIRY_MESSAGE
      );
    });

    test("doesNotExpire defaults to false and requires expiryDate when omitted", async () => {
      const input = baseInput();
      delete input.doesNotExpire;
      delete input.expiryDate;
      const doc = new Certification(input as Partial<ICertification>);
      await assertInvalidDocument(doc, "expiryDate", REQUIRED_EXPIRY_MESSAGE);
      assert.equal(doc.doesNotExpire, false);

      const withExpiry = new Certification(
        (() => {
          const rest = baseInput();
          delete rest.doesNotExpire;
          return rest;
        })() as Partial<ICertification>
      );
      await assertValidDocument(withExpiry);
      assert.equal(withExpiry.doesNotExpire, false);
    });
  });

  describe("persistence and update validation", () => {
    let mongoServer: Awaited<ReturnType<typeof startTestMongoServer>>;

    before(async () => {
      mongoServer = await startTestMongoServer();
    });

    after(async () => {
      await Certification.deleteMany({});
      await mongoServer.stop();
    });

    beforeEach(async () => {
      await Certification.deleteMany({});
    });

    test("save() persists valid expiring and non-expiring documents", async () => {
      const expiring = await buildDoc({
        doesNotExpire: false,
        expiryDate: EXPIRY_DATE,
      }).save();
      const nonExpiring = await buildDoc({
        name: "Lifetime certification",
        doesNotExpire: true,
        expiryDate: undefined,
      }).save();

      assert.ok(expiring._id);
      assert.equal(nonExpiring.expiryDate, undefined);
      assert.equal(await Certification.countDocuments({}), 2);
    });

    test("save() rejects invalid date order and does not persist the document", async () => {
      const doc = buildDoc({ expiryDate: BEFORE_ISSUE_DATE });

      await assert.rejects(doc.save(), (error: unknown) =>
        assertQueryValidationError(error, BEFORE_ISSUE_MESSAGE)
      );
      assert.equal(await Certification.countDocuments({}), 0);
    });

    test("Model.create() rejects doesNotExpire true combined with expiryDate", async () => {
      await assert.rejects(
        Certification.create(
          buildDoc({ doesNotExpire: true, expiryDate: EXPIRY_DATE }).toObject()
        ),
        (error: unknown) => assertQueryValidationError(error, NON_EXPIRING_MESSAGE)
      );
      assert.equal(await Certification.countDocuments({}), 0);
    });

    test("Model.create() rejects doesNotExpire false without expiryDate", async () => {
      await assert.rejects(
        Certification.create(
          buildDoc({ doesNotExpire: false, expiryDate: undefined }).toObject()
        ),
        (error: unknown) => assertQueryValidationError(error, REQUIRED_EXPIRY_MESSAGE)
      );
      assert.equal(await Certification.countDocuments({}), 0);
    });

    test("document save() rejects updates that make expiryDate earlier than issueDate", async () => {
      const saved = await buildDoc({ expiryDate: EXPIRY_DATE }).save();

      saved.expiryDate = BEFORE_ISSUE_DATE;
      await assert.rejects(
        saved.save(),
        (error: unknown) => assertQueryValidationError(error, BEFORE_ISSUE_MESSAGE)
      );

      const persisted = await Certification.findById(saved._id).lean();
      assert.equal(
        new Date(persisted!.expiryDate!).getTime(),
        EXPIRY_DATE.getTime()
      );
    });

    test("document save() rejects issueDate updates that exceed existing expiryDate", async () => {
      const saved = await buildDoc({ expiryDate: EXPIRY_DATE }).save();

      saved.issueDate = new Date("2027-01-01T00:00:00.000Z");
      await assert.rejects(
        saved.save(),
        (error: unknown) => assertQueryValidationError(error, BEFORE_ISSUE_MESSAGE)
      );
    });

    test("document save() rejects setting doesNotExpire true while expiryDate is set", async () => {
      const saved = await buildDoc({ expiryDate: EXPIRY_DATE }).save();

      saved.doesNotExpire = true;
      await assert.rejects(
        saved.save(),
        (error: unknown) => assertQueryValidationError(error, NON_EXPIRING_MESSAGE)
      );
    });

    test("document save() rejects setting doesNotExpire false when expiryDate is missing", async () => {
      const saved = await buildDoc({
        doesNotExpire: true,
        expiryDate: undefined,
      }).save();

      saved.doesNotExpire = false;
      await assert.rejects(
        saved.save(),
        (error: unknown) => assertQueryValidationError(error, REQUIRED_EXPIRY_MESSAGE)
      );

      const reloaded = await Certification.findById(saved._id).lean();
      assert.equal(reloaded!.doesNotExpire, true);
    });

    test("document save() allows removing expiryDate when marking certification as non-expiring", async () => {
      const saved = await buildDoc({ expiryDate: EXPIRY_DATE }).save();

      saved.doesNotExpire = true;
      saved.expiryDate = undefined;
      await saved.save();

      const reloaded = await Certification.findById(saved._id).lean();
      assert.equal(reloaded!.doesNotExpire, true);
      assert.equal(reloaded!.expiryDate, undefined);
    });

    test("findByIdAndUpdate with runValidators validates expiryDate against stored issueDate", async () => {
      const saved = await buildDoc().save();

      await assert.rejects(
        Certification.findByIdAndUpdate(
          saved._id,
          { expiryDate: BEFORE_ISSUE_DATE },
          { runValidators: true }
        ),
        (error: unknown) => assertQueryValidationError(error, BEFORE_ISSUE_MESSAGE)
      );

      await Certification.findByIdAndUpdate(
        saved._id,
        { expiryDate: ISSUE_DATE },
        { runValidators: true }
      );

      const reloaded = await Certification.findById(saved._id).lean();
      assert.equal(
        new Date(reloaded!.expiryDate!).getTime(),
        ISSUE_DATE.getTime()
      );
    });

    test("findByIdAndUpdate with runValidators validates doesNotExpire against stored expiryDate", async () => {
      const saved = await buildDoc({ expiryDate: EXPIRY_DATE }).save();

      await assert.rejects(
        Certification.findByIdAndUpdate(
          saved._id,
          { doesNotExpire: true },
          { runValidators: true }
        ),
        (error: unknown) => assertQueryValidationError(error, NON_EXPIRING_MESSAGE)
      );

      const reloaded = await Certification.findById(saved._id).lean();
      assert.equal(reloaded!.doesNotExpire, false);
      assert.ok(reloaded!.expiryDate);
    });

    test("findByIdAndUpdate with runValidators rejects doesNotExpire false when stored expiryDate is absent", async () => {
      const saved = await buildDoc({
        doesNotExpire: true,
        expiryDate: undefined,
      }).save();

      await assert.rejects(
        Certification.findByIdAndUpdate(
          saved._id,
          { doesNotExpire: false },
          { runValidators: true }
        ),
        (error: unknown) => assertQueryValidationError(error, REQUIRED_EXPIRY_MESSAGE)
      );

      const reloaded = await Certification.findById(saved._id).lean();
      assert.equal(reloaded!.doesNotExpire, true);
    });

    test("findByIdAndUpdate with runValidators validates issueDate against stored expiryDate", async () => {
      const saved = await buildDoc({ expiryDate: EXPIRY_DATE }).save();

      await assert.rejects(
        Certification.findByIdAndUpdate(
          saved._id,
          { issueDate: new Date("2027-01-01T00:00:00.000Z") },
          { runValidators: true }
        ),
        (error: unknown) => assertQueryValidationError(error, BEFORE_ISSUE_MESSAGE)
      );
    });

    test("findOneAndUpdate and updateOne with runValidators reject invalid flag/date combinations", async () => {
      const saved = await buildDoc().save();

      await assert.rejects(
        Certification.findOneAndUpdate(
          { _id: saved._id },
          { $set: { doesNotExpire: true, expiryDate: EXPIRY_DATE } },
          { runValidators: true }
        ),
        (error: unknown) => assertQueryValidationError(error, NON_EXPIRING_MESSAGE)
      );

      await assert.rejects(
        Certification.updateOne(
          { _id: saved._id },
          { $set: { expiryDate: BEFORE_ISSUE_DATE } },
          { runValidators: true }
        ),
        (error: unknown) => assertQueryValidationError(error, BEFORE_ISSUE_MESSAGE)
      );
    });

    test("explicit $set and $unset update with runValidators requires flag and date consistency", async () => {
      const saved = await buildDoc({ expiryDate: EXPIRY_DATE }).save();

      await assert.rejects(
        Certification.findByIdAndUpdate(
          saved._id,
          { $unset: { expiryDate: 1 } },
          { runValidators: true }
        ),
        (error: unknown) => assertQueryValidationError(error, REQUIRED_EXPIRY_MESSAGE)
      );

      await Certification.findByIdAndUpdate(
        saved._id,
        { $set: { doesNotExpire: true }, $unset: { expiryDate: 1 } },
        { runValidators: true }
      );

      const reloaded = await Certification.findById(saved._id).lean();
      assert.equal(reloaded!.doesNotExpire, true);
      assert.equal(reloaded!.expiryDate, undefined);
    });

    test("update with runValidators treats explicit null expiryDate as absent", async () => {
      const nonExpiring = await buildDoc({ doesNotExpire: true, expiryDate: undefined }).save();

      await Certification.findByIdAndUpdate(
        nonExpiring._id,
        { expiryDate: null },
        { runValidators: true }
      );

      const reloadedNonExpiring = await Certification.findById(nonExpiring._id).lean();
      assert.equal(reloadedNonExpiring!.expiryDate, null);

      const expiring = await buildDoc({
        name: "Expiring cert",
        doesNotExpire: false,
        expiryDate: EXPIRY_DATE,
      }).save();

      await assert.rejects(
        Certification.findByIdAndUpdate(
          expiring._id,
          { expiryDate: null },
          { runValidators: true }
        ),
        (error: unknown) => assertQueryValidationError(error, REQUIRED_EXPIRY_MESSAGE)
      );
    });

    test("updateMany with runValidators checks all matched documents against merged dates", async () => {
      await buildDoc({
        issueDate: new Date("2024-01-01T00:00:00.000Z"),
        expiryDate: new Date("2026-01-01T00:00:00.000Z"),
      }).save();
      await buildDoc({
        name: "Later issued cert",
        issueDate: new Date("2025-06-01T00:00:00.000Z"),
        expiryDate: new Date("2026-06-01T00:00:00.000Z"),
      }).save();

      await assert.rejects(
        Certification.updateMany(
          {},
          { expiryDate: new Date("2025-01-01T00:00:00.000Z") },
          { runValidators: true }
        ),
        (error: unknown) => assertQueryValidationError(error, BEFORE_ISSUE_MESSAGE)
      );

      await Certification.updateMany(
        {},
        { expiryDate: new Date("2026-12-01T00:00:00.000Z") },
        { runValidators: true }
      );
      assert.equal(
        await Certification.countDocuments({
          expiryDate: new Date("2026-12-01T00:00:00.000Z"),
        }),
        2
      );
    });

    test("updateMany with runValidators rejects when any matched document lacks required expiryDate", async () => {
      await buildDoc({
        name: "Non-expiring cert",
        doesNotExpire: true,
        expiryDate: undefined,
      }).save();
      await buildDoc({
        name: "Expiring cert",
        doesNotExpire: false,
        expiryDate: EXPIRY_DATE,
      }).save();

      await assert.rejects(
        Certification.updateMany(
          {},
          { doesNotExpire: false },
          { runValidators: true }
        ),
        (error: unknown) => assertQueryValidationError(error, REQUIRED_EXPIRY_MESSAGE)
      );

      assert.equal(await Certification.countDocuments({ doesNotExpire: true }), 1);
    });

    test("insertMany validates date consistency rules before inserting", async () => {
      await assert.rejects(
        Certification.insertMany([
          buildDoc({ expiryDate: BEFORE_ISSUE_DATE }).toObject(),
        ])
      );
      await assert.rejects(
        Certification.insertMany([
          buildDoc({ doesNotExpire: false, expiryDate: undefined }).toObject(),
        ])
      );
      assert.equal(await Certification.countDocuments({}), 0);
    });

    test("upsert with runValidators validates required and forbidden expiryDate", async () => {
      const input = baseInput();

      await assert.rejects(
        Certification.updateOne(
          { name: String(input.name) },
          { $set: { ...input, doesNotExpire: true, expiryDate: EXPIRY_DATE } },
          { runValidators: true, upsert: true }
        ),
        (error: unknown) => assertQueryValidationError(error, NON_EXPIRING_MESSAGE)
      );

      await assert.rejects(
        Certification.updateOne(
          { name: String(input.name) },
          { $set: { ...input, doesNotExpire: false, expiryDate: undefined } },
          { runValidators: true, upsert: true }
        ),
        (error: unknown) => assertQueryValidationError(error, REQUIRED_EXPIRY_MESSAGE)
      );

      const withoutFlag = { ...input };
      delete withoutFlag.doesNotExpire;
      delete withoutFlag.expiryDate;
      await assert.rejects(
        Certification.updateOne(
          { name: String(input.name) },
          { $set: withoutFlag },
          { runValidators: true, upsert: true }
        ),
        (error: unknown) => assertQueryValidationError(error, REQUIRED_EXPIRY_MESSAGE)
      );

      assert.equal(await Certification.countDocuments({}), 0);

      await Certification.updateOne(
        { name: String(input.name) },
        {
          $set: { ...input, doesNotExpire: true },
          $unset: { expiryDate: 1 },
        },
        { runValidators: true, upsert: true }
      );
      assert.equal(await Certification.countDocuments({}), 1);
    });

    test("findOneAndReplace with runValidators validates full replacement without merging dates", async () => {
      const saved = await buildDoc({ expiryDate: EXPIRY_DATE }).save();

      await assert.rejects(
        Certification.findOneAndReplace(
          { _id: saved._id },
          { ...baseInput(), doesNotExpire: true, expiryDate: EXPIRY_DATE },
          { runValidators: true }
        ),
        (error: unknown) => assertQueryValidationError(error, NON_EXPIRING_MESSAGE)
      );

      await assert.rejects(
        Certification.findOneAndReplace(
          { _id: saved._id },
          { ...baseInput(), doesNotExpire: false, expiryDate: undefined },
          { runValidators: true }
        ),
        (error: unknown) => assertQueryValidationError(error, REQUIRED_EXPIRY_MESSAGE)
      );

      await Certification.findOneAndReplace(
        { _id: saved._id },
        { ...baseInput(), doesNotExpire: true, expiryDate: undefined },
        { runValidators: true }
      );

      const reloaded = await Certification.findById(saved._id).lean();
      assert.equal(reloaded!.doesNotExpire, true);
      assert.equal(reloaded!.expiryDate, undefined);
    });

    test("findOneAndUpdate with sort validates the document matched by sort order", async () => {
      await buildDoc({
        issueDate: new Date("2024-01-01T00:00:00.000Z"),
        expiryDate: new Date("2026-01-01T00:00:00.000Z"),
      }).save();
      await buildDoc({
        name: "Later issued cert",
        issueDate: new Date("2025-06-01T00:00:00.000Z"),
        expiryDate: new Date("2026-06-01T00:00:00.000Z"),
      }).save();

      await Certification.findOneAndUpdate(
        {},
        { expiryDate: new Date("2025-01-01T00:00:00.000Z") },
        { runValidators: true, sort: { issueDate: 1 } }
      );

      await assert.rejects(
        Certification.findOneAndUpdate(
          {},
          { expiryDate: new Date("2025-01-01T00:00:00.000Z") },
          { runValidators: true, sort: { issueDate: -1 } }
        ),
        (error: unknown) => assertQueryValidationError(error, BEFORE_ISSUE_MESSAGE)
      );
    });
  });
});
