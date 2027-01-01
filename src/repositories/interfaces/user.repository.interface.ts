import type { IUser } from "@/shared/types/user";

export interface IUserRepository {
  create(data: IUser): Promise<IUser>;

  findById(id: string): Promise<IUser | null>;

  findByEmail(email: string): Promise<IUser | null>;

  findMany(): Promise<IUser[]>;

  updateById(
    id: string,
    data: Partial<IUser>
  ): Promise<IUser | null>;

  deleteById(id: string): Promise<IUser | null>;

  exists(id: string): Promise<boolean>;
}