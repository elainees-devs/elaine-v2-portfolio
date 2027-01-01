
import User from "@/models/User";
import type { IUser } from "@/shared/types/user";
import type { IUserRepository } from "@/repositories/interfaces/user.repository.interface";

export class UserRepository implements IUserRepository {
  async create(data: IUser): Promise<IUser> {
    const user = await User.create(data);
    return user;
  }

  async findById(id: string): Promise<IUser | null> {
    return User.findById(id).exec();
  }

  async findByEmail(email: string): Promise<IUser | null> {
    return User.findOne({
      email: email.toLowerCase().trim(),
    }).exec();
  }

  async findMany(): Promise<IUser[]> {
    return User.find().exec();
  }

  async updateById(
    id: string,
    data: Partial<IUser>
  ): Promise<IUser | null> {
    return User.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    }).exec();
  }

  async deleteById(id: string): Promise<IUser | null> {
    return User.findByIdAndDelete(id).exec();
  }

  async exists(id: string): Promise<boolean> {
    const user = await User.exists({ _id: id });
    return user !== null;
  }
}
