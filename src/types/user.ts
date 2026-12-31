export type UserRole = "admin";

export interface IUser {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  isActive: boolean;

  createdAt: Date;
  updatedAt: Date;
}