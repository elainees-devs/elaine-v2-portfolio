import Profile from "@/models/Profile";
import type { IProfile } from "@/shared/types/profile";
import type { IProfileRepository } from "./interfaces/profile.repository.interface";

export class ProfileRepository implements IProfileRepository {
  async findAll(): Promise<IProfile[]> {
    return Profile.find()
      .sort({ createdAt: -1 })
      .exec();
  }

  async findById(id: string): Promise<IProfile | null> {
    return Profile.findById(id).exec();
  }

  async findByKey(key: string): Promise<IProfile | null> {
    return Profile.findOne({
      key: key.toLowerCase().trim(),
    }).exec();
  }

  async findPublished(): Promise<IProfile[]> {
    return Profile.find({ isPublished: true }).exec();
  }

  async create(data: Partial<IProfile>): Promise<IProfile> {
    return Profile.create(data);
  }

  async update(
    id: string,
    data: Partial<IProfile>
  ): Promise<IProfile | null> {
    return Profile.findByIdAndUpdate(
      id,
      { $set: data },
      {
        new: true,
        runValidators: true,
      }
    ).exec();
  }

  async delete(id: string): Promise<IProfile | null> {
    return Profile.findByIdAndDelete(id).exec();
  }
}