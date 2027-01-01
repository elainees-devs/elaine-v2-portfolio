import { Types } from "mongoose";

export type MessageStatus =
  | "unread"
  | "read"
  | "replied"
  | "archived";

export interface IMessage {
  _id: Types.ObjectId;
  name: string;
  email: string;
  subject: string;
  message: string;

  status: MessageStatus;

  createdAt: Date;
  updatedAt: Date;
}