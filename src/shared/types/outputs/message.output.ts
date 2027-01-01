import type { IMessage } from "../message";

export type MessageOutput = Pick<
  IMessage,
  | "name"
  | "email"
  | "subject"
  | "message"
  | "status"
  | "createdAt"
  | "updatedAt"
> & {
  id: string;
};