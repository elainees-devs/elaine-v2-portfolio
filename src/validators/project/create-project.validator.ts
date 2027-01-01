
import { z } from "zod";
import { mediaSchema } from "../shared/media.validator";

export const createProjectSchema = z.object({
  title: z.string().trim().min(1).max(150),

  slug: z
    .string()
    .trim()
    .min(1)
    .max(150)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),

  shortDescription: z.string().trim().min(1).max(300),

  description: z.string().trim().min(1).max(5000),

  technologies: z.array(z.string().trim().min(1)).min(1),

  category: z.string().trim().min(1).max(100),

  thumbnail: mediaSchema,

  gallery: z.array(mediaSchema).default([]),

  liveUrl: z.string().trim().url().optional(),

  githubUrl: z.string().trim().url().optional(),

  featured: z.boolean().default(false),

  displayOrder: z.number().int().min(0).default(0),

  isPublished: z.boolean().default(false),
}).strict();

export type CreateProjectInput = z.infer<
  typeof createProjectSchema
>;
