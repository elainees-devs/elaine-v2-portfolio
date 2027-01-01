import { z } from "zod";
import { certificationDatePolicy } from "../../shared/validation/date-policies";
import { addDatePolicyIssues } from "../shared/date-refinement";

export const certificationBaseSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Certification name is required")
      .max(200, "Certification name cannot exceed 200 characters"),

    issuingOrganization: z
      .string()
      .trim()
      .min(1, "Issuing organization is required")
      .max(200, "Issuing organization cannot exceed 200 characters"),

    credentialId: z
      .string()
      .trim()
      .max(150, "Credential ID cannot exceed 150 characters")
      .optional(),

    credentialUrl: z.string().trim().url("Invalid credential URL").optional(),

    issueDate: z.coerce.date({
      error: "A valid issue date is required",
    }),

    expiryDate: z.coerce
      .date({
        error: "A valid expiry date is required",
      })
      .optional(),

    doesNotExpire: z.boolean(),

    displayOrder: z
      .number()
      .int("Display order must be an integer")
      .min(0, "Display order cannot be negative")
      .default(0),

    isPublished: z.boolean().default(false),
  })
  .strict();

export const createCertificationSchema = certificationBaseSchema.superRefine(
  (data, ctx) => {
    addDatePolicyIssues(
      ctx,
      certificationDatePolicy,
      "expiryDate",
      {
        startDate: data.issueDate,
        date: data.expiryDate,
        flag: data.doesNotExpire,
      },
      "full"
    );
  }
);

export type CreateCertificationInput = z.infer<typeof createCertificationSchema>;
