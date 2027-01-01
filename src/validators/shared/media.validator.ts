
import { z } from "zod";

export const mediaSchema = z.object({
  publicId: z
    .string()
    .trim()
    .min(1, "Media public ID is required"),

  url: z
    .string()
    .url("Invalid media URL"),

  secureUrl: z
    .string()
    .url("Invalid secure media URL"),

  resourceType: z.enum(["image", "video", "raw"]),

  format: z
    .string()
    .trim()
    .min(1, "Media format is required"),

  folder: z
    .string()
    .trim()
    .min(1, "Media folder is required"),

  fileName: z
    .string()
    .trim()
    .min(1, "Media filename is required"),
}).strict();

export type MediaInput = z.infer<typeof mediaSchema>;
