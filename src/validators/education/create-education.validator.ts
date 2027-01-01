
import { z } from "zod";

export const createEducationSchema = z
  .object({
    institution: z
      .string()
      .trim()
      .min(1, "Institution is required")
      .max(200, "Institution cannot exceed 200 characters"),

    qualification: z
      .string()
      .trim()
      .min(1, "Qualification is required")
      .max(200, "Qualification cannot exceed 200 characters"),

    fieldOfStudy: z
      .string()
      .trim()
      .min(1, "Field of study is required")
      .max(200, "Field of study cannot exceed 200 characters"),

    description: z
      .string()
      .trim()
      .max(2000, "Description cannot exceed 2000 characters")
      .optional(),

    startDate: z.coerce.date({
      error: "A valid start date is required",
    }),

    endDate: z.coerce
      .date({
        error: "A valid end date is required",
      })
      .optional(),

    isCurrent: z.boolean(),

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
        message: "End date must be omitted when education is current.",
      });
    }

    if (!data.isCurrent && data.endDate === undefined) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["endDate"],
        message: "End date is required when education is not current.",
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

export type CreateEducationInput = z.infer<typeof createEducationSchema>;
