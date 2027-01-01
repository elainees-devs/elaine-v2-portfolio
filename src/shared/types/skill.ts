import { Types } from "mongoose";
import type { IAudit } from "./shared/audit";

export interface ISkill extends IAudit {
  _id: Types.ObjectId;
  name: string;
  category: string;
  description?: string;
  icon?: string;

  displayOrder: number;
  isPublished: boolean;
}