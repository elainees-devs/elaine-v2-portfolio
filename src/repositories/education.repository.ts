import Education from "@/models/Education";
import type { IEducation } from "@/shared/types/education";
import type { IEducationRepository } from "./interfaces/education.repository.interface";

export class EducationRepository implements IEducationRepository {
  async findAll(): Promise<IEducation[]> {
    return Education.find()
      .sort({ displayOrder: 1 })
      .exec();
  }

  async findById(id: string): Promise<IEducation | null> {
    return Education.findById(id).exec();
  }

  async findPublished(): Promise<IEducation[]> {
    return Education.find({ isPublished: true })
      .sort({ displayOrder: 1 })
      .exec();
  }

  async create(data: Partial<IEducation>): Promise<IEducation> {
    return Education.create(data);
  }

  async update(
    id: string,
    data: Partial<IEducation>
  ): Promise<IEducation | null> {
    return Education.findByIdAndUpdate(
      id,
      { $set: data },
      {
        new: true,
        runValidators: true,
      }
    ).exec();
  }

  async delete(id: string): Promise<IEducation | null> {
    return Education.findByIdAndDelete(id).exec();
  }
}