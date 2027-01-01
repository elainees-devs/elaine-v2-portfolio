
import { z } from "zod";

export const messageStatusSchema = z.enum([
  "unread",
  "read",
  "replied",
  "archived",
]);

export const updateMessageSchema = z.object({
  status: messageStatusSchema,
}).strict();

export type UpdateMessageInput = z.infer<
  typeof updateMessageSchema
>;
