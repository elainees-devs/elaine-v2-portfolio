
import { z } from "zod";
import { createCertificationSchema } from "./create-certification.validator";

export const updateCertificationSchema = createCertificationSchema
  .partial()
  .strict()
  .refine(
    (data) => {
      if (data.doesNotExpire === true && data.expiryDate !== undefined) {
        return false;
      }

      if (
        data.issueDate !== undefined &&
        data.expiryDate !== undefined
      ) {
        return data.expiryDate >= data.issueDate;
      }

      return true;
    },
    {
      message: "Expiry date must be after issue date, or omitted when certification does not expire",
      path: ["expiryDate"],
    }
  );

export type UpdateCertificationInput = z.infer<
  typeof updateCertificationSchema
>;
