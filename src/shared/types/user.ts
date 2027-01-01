import { Types } from "mongoose";
import { IAudit } from "./shared/audit";

export type UserRole = "admin";

export interface IUser extends Omit<IAudit, "createdBy" | "updatedBy"> {
  _id: Types.ObjectId;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  isActive: boolean;

  // Password reset
  passwordResetToken?: string | null;
  passwordResetExpires?: Date | null;
}
