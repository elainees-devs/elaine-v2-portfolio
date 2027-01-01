
import { z } from "zod";

export const createCertificationSchema = z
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
  .strict()
  .superRefine((data, ctx) => {
    if (data.doesNotExpire && data.expiryDate !== undefined) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["expiryDate"],
        message: "Expiry date must be omitted when certification does not expire.",
      });
    }

    if (!data.doesNotExpire && data.expiryDate === undefined) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["expiryDate"],
        message: "Expiry date is required when certification expires.",
      });
    }

    if (data.expiryDate !== undefined && data.expiryDate < data.issueDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["expiryDate"],
        message: "Expiry date cannot be before issue date.",
      });
    }
  });

export type CreateCertificationInput = z.infer<typeof createCertificationSchema>;
