import { z } from "zod";
import { experienceDatePolicy } from "../../shared/validation/date-policies";
import { addDatePolicyIssues } from "../shared/date-refinement";

export const experienceBaseSchema = z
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
  .strict();

export const createExperienceSchema = experienceBaseSchema.superRefine(
  (data, ctx) => {
    addDatePolicyIssues(
      ctx,
      experienceDatePolicy,
      "endDate",
      {
        startDate: data.startDate,
        date: data.endDate,
        flag: data.isCurrent,
      },
      "full"
    );
  }
);

export type CreateExperienceInput = z.infer<typeof createExperienceSchema>;
