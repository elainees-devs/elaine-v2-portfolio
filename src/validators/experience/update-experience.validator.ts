
import { z } from "zod";
import { createExperienceSchema } from "./create-experience.validator";

export const updateExperienceSchema = createExperienceSchema
  .partial()
  .strict()
  .refine(
    (data) => {
      if (data.isCurrent === true && data.endDate !== undefined) {
        return false;
      }

      if (
        data.startDate !== undefined &&
        data.endDate !== undefined
      ) {
        return data.endDate >= data.startDate;
      }

      return true;
    },
    {
      message:
        "End date must be after start date, or omitted when experience is current",
      path: ["endDate"],
    }
  );

export type UpdateExperienceInput = z.infer<
  typeof updateExperienceSchema
>;
