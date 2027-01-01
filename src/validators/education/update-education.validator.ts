
import { z } from "zod";
import { createEducationSchema } from "./create-education.validator";

export const updateEducationSchema = createEducationSchema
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
        "End date must be after start date, or omitted when education is current",
      path: ["endDate"],
    }
  );

export type UpdateEducationInput = z.infer<
  typeof updateEducationSchema
>;
