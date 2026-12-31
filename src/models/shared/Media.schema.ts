import { Schema } from "mongoose";
import type { IMedia } from "@/shared/types/shared/media";

export const MediaSchema = new Schema<IMedia>(
  {
    publicId: {
      type: String,
      required: true,
      trim: true,
    },
    url: {
      type: String,
      required: true,
      trim: true,
    },
    secureUrl: {
      type: String,
      required: true,
      trim: true,
    },
    resourceType: {
      type: String,
      enum: ["image", "video", "raw"],
      required: true,
    },
    format: {
      type: String,
      required: true,
      trim: true,
    },
    folder: {
      type: String,
      required: true,
      trim: true,
    },
    fileName: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    _id: false,
  }
);
