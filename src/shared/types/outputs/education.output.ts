import { IEducation } from "../education";


export type EducationOutput = Pick<
  IEducation,
  | "institution"
  | "qualification"
  | "fieldOfStudy"
  | "description"
  | "startDate"
  | "endDate"
  | "isCurrent"
  | "displayOrder"
>& {
  id: string;
};