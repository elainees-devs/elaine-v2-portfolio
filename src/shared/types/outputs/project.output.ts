import { IProject } from "../project";

export type ProjectOutput = Pick<
  IProject,
  | "title"
  | "slug"
  | "shortDescription"
  | "description"
  | "technologies"
  | "category"
  | "thumbnail"
  | "gallery"
  | "liveUrl"
  | "githubUrl"
  | "featured"
  | "displayOrder"
>& {
  id: string;
};