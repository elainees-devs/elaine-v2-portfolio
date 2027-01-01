import { Types } from "mongoose";
import { IAudit } from "./shared/audit";

export interface ISiteContent extends IAudit {
   _id: Types.ObjectId;
  key: string;
  section: string;
  title: string;
  content?: string;

  data?: Record<string, unknown>;

  isPublished: boolean;

}