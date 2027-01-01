import mongoose, { Schema, Model } from "mongoose";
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

const Certification: Model<ICertification> =
  mongoose.models.Certification ||
  mongoose.model<ICertification>("Certification", CertificationSchema);

export default Certification;