import { IAudit } from "./shared/audit";

export interface IEducation extends IAudit {
  institution: string;
  qualification: string;
  fieldOfStudy: string;
  description?: string;

  startDate: Date;
  endDate?: Date;
  isCurrent: boolean;

  displayOrder: number;
  isPublished: boolean;

  createdAt: Date;
  updatedAt: Date;
}