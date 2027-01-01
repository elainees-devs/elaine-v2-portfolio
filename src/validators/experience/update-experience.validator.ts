import { z } from "zod";
import { experienceDatePolicy } from "../../shared/validation/date-policies";
import { addDatePolicyIssues } from "../shared/date-refinement";
import { experienceBaseSchema } from "./create-experience.validator";

export const updateExperienceSchema = experienceBaseSchema
  .partial()
  .strict()
  .superRefine((data, ctx) => {
    addDatePolicyIssues(
      ctx,
      experienceDatePolicy,
      "endDate",
      {
        startDate: data.startDate,
        date: data.endDate,
        flag: data.isCurrent,
      },
      "partial"
    );
  });

export type UpdateExperienceInput = z.infer<typeof updateExperienceSchema>;
