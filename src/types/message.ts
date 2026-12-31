export type MessageStatus =
  | "unread"
  | "read"
  | "replied"
  | "archived";

export interface IMessage {
  name: string;
  email: string;
  subject: string;
  message: string;

  status: MessageStatus;

  createdAt: Date;
  updatedAt: Date;
}