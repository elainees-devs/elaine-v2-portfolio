import type { IUser } from "@/shared/types/user";

export interface IAuthRepository {
  findByEmailForAuthentication(email: string): Promise<IUser | null>;

  findByPasswordResetToken(token: string): Promise<IUser | null>;

  updatePassword(
    userId: string,
    hashedPassword: string
  ): Promise<IUser | null>;

  setPasswordResetToken(
    userId: string,
    token: string,
    expiresAt: Date
  ): Promise<IUser | null>;
}