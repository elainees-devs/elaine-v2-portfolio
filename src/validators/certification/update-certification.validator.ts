import { z } from "zod";
import { certificationDatePolicy } from "../../shared/validation/date-policies";
import { addDatePolicyIssues } from "../shared/date-refinement";
import { certificationBaseSchema } from "./create-certification.validator";

export const updateCertificationSchema = certificationBaseSchema
  .partial()
  .strict()
  .superRefine((data, ctx) => {
    addDatePolicyIssues(
      ctx,
      certificationDatePolicy,
      "expiryDate",
      {
        startDate: data.issueDate,
        date: data.expiryDate,
        flag: data.doesNotExpire,
      },
      "partial"
    );
  });

export type UpdateCertificationInput = z.infer<typeof updateCertificationSchema>;
