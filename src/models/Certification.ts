import mongoose, { Schema, type Model } from "mongoose";
import type { ICertification } from "@/shared/types/certification";

const CertificationSchema = new Schema<ICertification>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    issuingOrganization: {
      type: String,
      required: true,
      trim: true,
    },

    credentialId: {
      type: String,
      trim: true,
    },

    credentialUrl: {
      type: String,
      trim: true,
    },

    issueDate: {
      type: Date,
      required: true,
    },

    expiryDate: {
      type: Date,
    },

    doesNotExpire: {
      type: Boolean,
      required: true,
      default: false,
    },

    displayOrder: {
      type: Number,
      required: true,
      default: 0,
    },

    isPublished: {
      type: Boolean,
      required: true,
      default: false,
    },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    updatedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Supports public listing queries filtered by publication status and sorted by displayOrder.
CertificationSchema.index({ isPublished: 1, displayOrder: 1 });

CertificationSchema.pre("validate", function () {
  if (this.expiryDate && this.issueDate && this.expiryDate < this.issueDate) {
    this.invalidate("expiryDate", "Expiry date cannot be before issue date.");
  }

  if (this.doesNotExpire && this.expiryDate) {
    this.invalidate(
      "expiryDate",
      "Expiry date must be omitted when certification does not expire."
    );
  }

  if (!this.doesNotExpire && !this.expiryDate) {
    this.invalidate(
      "expiryDate",
      "Expiry date is required when certification expires."
    );
  }
});

const Certification: Model<ICertification> =
  mongoose.models.Certification ||
  mongoose.model<ICertification>("Certification", CertificationSchema);

export default Certification;
