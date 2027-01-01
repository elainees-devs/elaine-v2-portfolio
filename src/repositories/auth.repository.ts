import User from "@/models/User";
import type { IUser } from "@/shared/types/user";
import { IAuthRepository } from "./interfaces/auth.repository.interfaces";


export class AuthRepository implements IAuthRepository {
  async findByEmailForAuthentication(
    email: string
  ): Promise<IUser | null> {
    return User.findOne({
      email: email.toLowerCase().trim(),
    })
      .select("+password")
      .exec();
  }

  async findByPasswordResetToken(
    token: string
  ): Promise<IUser | null> {
    return User.findOne({
      passwordResetToken: token,
      passwordResetExpires: { $gt: new Date() },
    })
      .select("+passwordResetToken +passwordResetExpires")
      .exec();
  }

  async updatePassword(
    userId: string,
    hashedPassword: string
  ): Promise<IUser | null> {
    return User.findByIdAndUpdate(
      userId,
      {
        $set: { password: hashedPassword },
        $unset: {
          passwordResetToken: "",
          passwordResetExpires: "",
        },
      },
      {
        new: true,
        runValidators: true,
      }
    ).exec();
  }

  async setPasswordResetToken(
    userId: string,
    token: string,
    expiresAt: Date
  ): Promise<IUser | null> {
    return User.findByIdAndUpdate(
      userId,
      {
        $set: {
          passwordResetToken: token,
          passwordResetExpires: expiresAt,
        },
      },
      {
        new: true,
        runValidators: true,
      }
    )
      .select("+passwordResetToken +passwordResetExpires")
      .exec();
  }
}