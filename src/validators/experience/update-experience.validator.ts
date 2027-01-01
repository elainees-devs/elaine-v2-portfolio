
import { z } from "zod";
import { createExperienceSchema } from "./create-experience.validator";

export const updateExperienceSchema = createExperienceSchema
  .partial()
  .strict()
  .superRefine((data, ctx) => {
    if (data.isCurrent === true && data.endDate !== undefined) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["endDate"],
        message: "End date must be omitted when experience is current.",
      });
    }

    if (data.isCurrent === false && data.endDate === undefined) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["endDate"],
        message:
          "End date is required when marking experience as not current. Provide endDate or keep isCurrent true.",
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

export type UpdateExperienceInput = z.infer<typeof updateExperienceSchema>;
