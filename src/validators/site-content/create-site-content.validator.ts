
import { z } from "zod";

export const createSiteContentSchema = z.object({
  key: z
    .string()
    .trim()
    .min(1, "Content key is required")
    .max(100, "Content key cannot exceed 100 characters")
    .regex(
      /^[a-zA-Z0-9_-]+$/,
      "Content key can only contain letters, numbers, underscores, and hyphens"
    ),

  section: z
    .string()
    .trim()
    .min(1, "Section is required")
    .max(100, "Section cannot exceed 100 characters"),

  title: z
    .string()
    .trim()
    .min(1, "Title is required")
    .max(200, "Title cannot exceed 200 characters"),

  content: z
    .string()
    .trim()
    .max(10000, "Content cannot exceed 10000 characters")
    .optional(),

  data: z
    .record(z.string(), z.unknown())
    .optional(),

  isPublished: z
    .boolean()
    .default(false),
}).strict();

export type CreateSiteContentInput = z.infer<
  typeof createSiteContentSchema
>;
