import Experience from "@/models/Experience";
import type { IExperience } from "@/shared/types/experience";
import type { IExperienceRepository } from "./interfaces/experience.repository.interface";

export class ExperienceRepository implements IExperienceRepository {
  async findAll(): Promise<IExperience[]> {
    return Experience.find()
      .sort({ displayOrder: 1 })
      .exec();
  }

  async findById(id: string): Promise<IExperience | null> {
    return Experience.findById(id).exec();
  }

  async findPublished(): Promise<IExperience[]> {
    return Experience.find({ isPublished: true })
      .sort({ displayOrder: 1 })
      .exec();
  }

  async create(data: Partial<IExperience>): Promise<IExperience> {
    return Experience.create(data);
  }

  async update(
    id: string,
    data: Partial<IExperience>
  ): Promise<IExperience | null> {
    return Experience.findByIdAndUpdate(
      id,
      { $set: data },
      {
        new: true,
        runValidators: true,
      }
    ).exec();
  }

  async delete(id: string): Promise<IExperience | null> {
    return Experience.findByIdAndDelete(id).exec();
  }
}