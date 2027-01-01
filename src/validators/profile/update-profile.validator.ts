
import { z } from "zod";
import { createProfileSchema } from "./create-profile.validator";

export const updateProfileSchema = createProfileSchema
  .partial()
  .strict();

export type UpdateProfileInput = z.infer<
  typeof updateProfileSchema
>;
