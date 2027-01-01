import { z } from "zod";

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Invalid email address"),
}).strict();

export type ForgotPasswordInput = z.infer<
  typeof forgotPasswordSchema
>;