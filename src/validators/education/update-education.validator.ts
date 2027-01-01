import { z } from "zod";
import { educationDatePolicy } from "../../shared/validation/date-policies";
import { addDatePolicyIssues } from "../shared/date-refinement";
import { educationBaseSchema } from "./create-education.validator";

export const updateEducationSchema = educationBaseSchema
  .partial()
  .strict()
  .superRefine((data, ctx) => {
    addDatePolicyIssues(
      ctx,
      educationDatePolicy,
      "endDate",
      {
        startDate: data.startDate,
        date: data.endDate,
        flag: data.isCurrent,
      },
      "partial"
    );
  });

export type UpdateEducationInput = z.infer<typeof updateEducationSchema>;
