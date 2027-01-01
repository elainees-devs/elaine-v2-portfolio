import mongoose, { Schema, type Model } from "mongoose";
import type { IExperience } from "@/shared/types/experience";

const ExperienceSchema = new Schema<IExperience>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    organization: {
      type: String,
      required: true,
      trim: true,
    },

    type: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      type: String,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    responsibilities: {
      type: [String],
      required: true,
      default: [],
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

    technologies: {
      type: [String],
      required: true,
      default: [],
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
ExperienceSchema.index({ isPublished: 1, displayOrder: 1 });

ExperienceSchema.pre("validate", function () {
  if (this.endDate && this.endDate < this.startDate) {
    this.invalidate("endDate", "End date cannot be before start date.");
  }

  if (this.isCurrent && this.endDate) {
    this.invalidate("endDate", "End date must be omitted when experience is current.");
  }

  if (!this.isCurrent && !this.endDate) {
    this.invalidate("endDate", "End date is required when experience is not current.");
  }
});

const Experience: Model<IExperience> =
  mongoose.models.Experience ||
  mongoose.model<IExperience>("Experience", ExperienceSchema);

export default Experience;
