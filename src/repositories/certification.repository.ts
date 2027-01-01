import Certification from "@/models/Certification";
import type { ICertification } from "@/shared/types/certification";
import type { ICertificationRepository } from "./interfaces/certification.repository.interface";

export class CertificationRepository implements ICertificationRepository {
  async findAll(): Promise<ICertification[]> {
    return Certification.find()
      .sort({ displayOrder: 1 })
      .exec();
  }

  async findById(id: string): Promise<ICertification | null> {
    return Certification.findById(id).exec();
  }

  async findPublished(): Promise<ICertification[]> {
    return Certification.find({ isPublished: true })
      .sort({ displayOrder: 1 })
      .exec();
  }

  async create(data: Partial<ICertification>): Promise<ICertification> {
    return Certification.create(data);
  }

  async update(
    id: string,
    data: Partial<ICertification>
  ): Promise<ICertification | null> {
    return Certification.findByIdAndUpdate(
      id,
      { $set: data },
      {
        new: true,
        runValidators: true,
      }
    ).exec();
  }

  async delete(id: string): Promise<ICertification | null> {
    return Certification.findByIdAndDelete(id).exec();
  }
}