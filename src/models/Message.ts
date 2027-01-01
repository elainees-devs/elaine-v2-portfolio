import mongoose, { Schema, type Model } from "mongoose";
import type { IMessage } from "@/shared/types/message";

const MessageSchema = new Schema<IMessage>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    subject: {
      type: String,
      required: true,
      trim: true,
    },

    message: {
      type: String,
      required: true,
      trim: true,
    },

    status: {
      type: String,
      enum: ["unread", "read", "replied", "archived"],
      required: true,
      default: "unread",
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Supports inbox filtering by status and newest-first listing.
MessageSchema.index({ status: 1, createdAt: -1 });

const Message: Model<IMessage> =
  mongoose.models.Message || mongoose.model<IMessage>("Message", MessageSchema);

export default Message;
