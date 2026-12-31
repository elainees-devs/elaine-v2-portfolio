import { IAudit } from "./shared/audit";



export type UserRole = "admin";

export interface IUser extends Omit<IAudit, "createdBy" | "updatedBy"> {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  isActive: boolean;
}
