import { Types } from "mongoose";
import { IAudit } from "./shared/audit";

export interface IEducation extends IAudit {
  _id: Types.ObjectId;
  institution: string;
  qualification: string;
  fieldOfStudy: string;
  description?: string;

  startDate: Date;
  endDate?: Date;
  isCurrent: boolean;

  displayOrder: number;
  isPublished: boolean;
}