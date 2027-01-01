
import { z } from "zod";
import { createProjectSchema } from "./create-project.validator";

export const updateProjectSchema = createProjectSchema
  .partial()
  .strict();

export type UpdateProjectInput = z.infer<
  typeof updateProjectSchema
>;
