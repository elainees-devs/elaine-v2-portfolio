
import type { IUser, UserRole } from "../user";

/**
 * Input for creating a user.
 */
export interface CreateUserInput {
  name: IUser["name"];
  email: IUser["email"];
  password: IUser["password"];
  role?: UserRole;
  isActive?: IUser["isActive"];
}

/**
 * Input for updating a user.
 */
export interface UpdateUserInput {
  name?: IUser["name"];
  email?: IUser["email"];
  password?: IUser["password"];
  role?: UserRole;
  isActive?: IUser["isActive"];
}
