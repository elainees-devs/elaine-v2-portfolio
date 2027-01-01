
import { z } from "zod";
import { createSiteContentSchema } from "./create-site-content.validator";

export const updateSiteContentSchema = createSiteContentSchema
  .partial()
  .strict();

export type UpdateSiteContentInput = z.infer<
  typeof updateSiteContentSchema
>;
