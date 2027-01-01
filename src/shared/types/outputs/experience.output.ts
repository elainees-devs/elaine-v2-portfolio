import { IExperience } from "../experience";


export type ExperienceOutput = Pick<
  IExperience,
  | "title"
  | "organization"
  | "type"
  | "location"
  | "description"
  | "responsibilities"
  | "startDate"
  | "endDate"
  | "isCurrent"
  | "technologies"
  | "displayOrder"
>& {
  id: string;
};