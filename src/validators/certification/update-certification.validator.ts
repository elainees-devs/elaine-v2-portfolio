
import { z } from "zod";
import { createCertificationSchema } from "./create-certification.validator";

export const updateCertificationSchema = createCertificationSchema
  .partial()
  .strict()
  .superRefine((data, ctx) => {
    if (data.doesNotExpire === true && data.expiryDate !== undefined) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["expiryDate"],
        message: "Expiry date must be omitted when certification does not expire.",
      });
    }

    if (data.doesNotExpire === false && data.expiryDate === undefined) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["expiryDate"],
        message:
          "Expiry date is required when marking certification as expiring. Provide expiryDate or keep doesNotExpire true.",
      });
    }

    if (data.issueDate !== undefined && data.expiryDate !== undefined) {
      if (data.expiryDate < data.issueDate) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["expiryDate"],
          message: "Expiry date cannot be before issue date.",
        });
      }
    }
  });

export type UpdateCertificationInput = z.infer<typeof updateCertificationSchema>;
