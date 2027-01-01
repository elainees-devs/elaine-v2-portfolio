import type { IMessage } from "@/shared/types";
import type { MessageOutput } from "@/shared/types/outputs";

export const mapMessageToOutput = (
  message: IMessage
): MessageOutput => {
  return {
    id: message._id.toString(),
    name: message.name,
    email: message.email,
    subject: message.subject,
    message: message.message,
    status: message.status,
    createdAt: message.createdAt,
    updatedAt: message.updatedAt,
  };
};