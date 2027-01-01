import { Types } from "mongoose";
import { IAudit } from "./shared/audit";

export interface ICertification extends IAudit {
   _id: Types.ObjectId;
  name: string;
  issuingOrganization: string;

  credentialId?: string;
  credentialUrl?: string;

  issueDate: Date;
  expiryDate?: Date;
  doesNotExpire: boolean;

  displayOrder: number;
  isPublished: boolean;
}