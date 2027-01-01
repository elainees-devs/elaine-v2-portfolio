import { IUser } from "../user";


export type UserOutput = Pick<
  IUser,
  | "name"
  | "email"
  | "role"
  | "isActive"
>& {
  id: string;
};