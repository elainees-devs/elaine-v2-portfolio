
import { z } from "zod";
import { createEducationSchema } from "./create-education.validator";

export const updateEducationSchema = createEducationSchema
  .partial()
  .strict()
  .superRefine((data, ctx) => {
    if (data.isCurrent === true && data.endDate !== undefined) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["endDate"],
        message: "End date must be omitted when education is current.",
      });
    }

    if (data.isCurrent === false && data.endDate === undefined) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["endDate"],
        message:
          "End date is required when marking education as not current. Provide endDate or keep isCurrent true.",
      });
    }

    if (data.startDate !== undefined && data.endDate !== undefined) {
      if (data.endDate < data.startDate) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["endDate"],
          message: "End date cannot be before start date.",
        });
      }
    }
  });

export type UpdateEducationInput = z.infer<typeof updateEducationSchema>;
