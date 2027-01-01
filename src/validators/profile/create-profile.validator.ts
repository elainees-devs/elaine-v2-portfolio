
import { z } from "zod";

const socialLinkSchema = z.object({
  platform: z
    .string()
    .trim()
    .min(1, "Platform is required")
    .max(50, "Platform cannot exceed 50 characters"),

  url: z
    .string()
    .trim()
    .url("Invalid social link URL"),
}).strict();

export const createProfileSchema = z.object({
  key: z
    .string()
    .trim()
    .min(1, "Profile key is required")
    .max(100, "Profile key cannot exceed 100 characters"),

  fullName: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(100, "Full name cannot exceed 100 characters"),

  title: z
    .string()
    .trim()
    .min(1, "Title is required")
    .max(150, "Title cannot exceed 150 characters"),

  headline: z
    .string()
    .trim()
    .min(1, "Headline is required")
    .max(250, "Headline cannot exceed 250 characters"),

  bio: z
    .string()
    .trim()
    .min(10, "Bio must be at least 10 characters")
    .max(3000, "Bio cannot exceed 3000 characters"),

  email: z
    .string()
    .trim()
    .email("Invalid email address")
    .toLowerCase(),

  phone: z
    .string()
    .trim()
    .max(30, "Phone number cannot exceed 30 characters")
    .optional(),

  location: z
    .string()
    .trim()
    .max(150, "Location cannot exceed 150 characters")
    .optional(),

  profileImage: z
    .object({
      url: z.string().url("Invalid image URL"),
      publicId: z.string().min(1),
      alt: z.string().optional(),
    })
    .strict()
    .optional(),

  resume: z
    .object({
      url: z.string().url("Invalid resume URL"),
      publicId: z.string().min(1),
      alt: z.string().optional(),
    })
    .strict()
    .optional(),

  socialLinks: z
    .array(socialLinkSchema)
    .default([]),

  isPublished: z
    .boolean()
    .default(false),
}).strict();

export type CreateProfileInput = z.infer<
  typeof createProfileSchema
>;
