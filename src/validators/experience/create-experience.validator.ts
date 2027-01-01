
import { z } from "zod";

export const createExperienceSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(1, "Job title is required")
      .max(150, "Title cannot exceed 150 characters"),

    organization: z
      .string()
      .trim()
      .min(1, "Organization is required")
      .max(200, "Organization cannot exceed 200 characters"),

    type: z
      .string()
      .trim()
      .min(1, "Experience type is required")
      .max(100, "Experience type cannot exceed 100 characters"),

    location: z
      .string()
      .trim()
      .max(150, "Location cannot exceed 150 characters")
      .optional(),

    description: z
      .string()
      .trim()
      .min(1, "Description is required")
      .max(3000, "Description cannot exceed 3000 characters"),

    responsibilities: z
      .array(z.string().trim().min(1, "Responsibility cannot be empty"))
      .min(1, "At least one responsibility is required"),

    startDate: z.coerce.date({
      error: "A valid start date is required",
    }),

    endDate: z.coerce
      .date({
        error: "A valid end date is required",
      })
      .optional(),

    isCurrent: z.boolean(),

    technologies: z
      .array(z.string().trim().min(1, "Technology cannot be empty"))
      .default([]),

    displayOrder: z
      .number()
      .int("Display order must be an integer")
      .min(0, "Display order cannot be negative")
      .default(0),

    isPublished: z.boolean().default(false),
  })
  .strict()
  .superRefine((data, ctx) => {
    if (data.isCurrent && data.endDate !== undefined) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["endDate"],
        message: "End date must be omitted when experience is current.",
      });
    }

    if (!data.isCurrent && data.endDate === undefined) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["endDate"],
        message: "End date is required when experience is not current.",
      });
    }

    if (data.endDate !== undefined && data.endDate < data.startDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["endDate"],
        message: "End date cannot be before start date.",
      });
    }
  });

export type CreateExperienceInput = z.infer<typeof createExperienceSchema>;
