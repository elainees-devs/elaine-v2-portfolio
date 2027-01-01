import { z } from "zod";

export const createSkillSchema = z.object({
  name: z
    .string()
    .min(2, "Skill name must be at least 2 characters")
    .max(100, "Skill name cannot exceed 100 characters")
    .trim(),

  category: z
    .string()
    .min(2, "Category must be at least 2 characters")
    .max(100, "Category cannot exceed 100 characters")
    .trim(),

  description: z
    .string()
    .max(500, "Description cannot exceed 500 characters")
    .trim()
    .optional(),

  icon: z
    .string()
    .max(100, "Icon cannot exceed 100 characters")
    .trim()
    .optional(),

  displayOrder: z
    .number()
    .int("Display order must be an integer")
    .min(0, "Display order cannot be negative"),

  isPublished: z.boolean().default(false),
});

export type CreateSkillInput = z.infer<typeof createSkillSchema>;