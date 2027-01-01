import mongoose, { Schema, type Model } from "mongoose";
import type { IEducation } from "@/shared/types/education";
import { educationDatePolicy } from "../shared/validation/date-policies";
import { applyDateConsistencyValidation } from "./shared/dateValidators";

const EducationSchema = new Schema<IEducation>(
  {
    institution: {
      type: String,
      required: true,
      trim: true,
    },

    qualification: {
      type: String,
      required: true,
      trim: true,
    },

    fieldOfStudy: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      trim: true,
    },

    startDate: {
      type: Date,
      required: true,
    },

    endDate: {
      type: Date,
    },

    isCurrent: {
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
EducationSchema.index({ isPublished: 1, displayOrder: 1 });

applyDateConsistencyValidation(EducationSchema, {
  dateField: "endDate",
  startDateField: "startDate",
  flagField: "isCurrent",
  policy: educationDatePolicy,
});

const Education: Model<IEducation> =
  mongoose.models.Education ||
  mongoose.model<IEducation>("Education", EducationSchema);

export default Education;
