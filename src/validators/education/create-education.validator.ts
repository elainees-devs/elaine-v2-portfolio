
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

    startDate: z.coerce.date(),

    endDate: z.coerce.date().optional(),

    isCurrent: z.boolean(),

    displayOrder: z
      .number()
      .int("Display order must be an integer")
      .min(0, "Display order cannot be negative")
      .default(0),

    isPublished: z.boolean().default(false),
  })
  .strict()
  .refine(
    (data) => {
      if (data.isCurrent && data.endDate !== undefined) {
        return false;
      }

      if (data.endDate !== undefined) {
        return data.endDate >= data.startDate;
      }

      return true;
    },
    {
      message:
        "End date must be after start date, or omitted when education is current",
      path: ["endDate"],
    }
  );

export type CreateEducationInput = z.infer<
  typeof createEducationSchema
>;
