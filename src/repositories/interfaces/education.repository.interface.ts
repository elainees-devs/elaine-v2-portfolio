import type { IEducation } from "@/shared/types/education";

export interface IEducationRepository {
  findAll(): Promise<IEducation[]>;

  findById(id: string): Promise<IEducation | null>;

  findPublished(): Promise<IEducation[]>;

  create(data: Partial<IEducation>): Promise<IEducation>;

  update(
    id: string,
    data: Partial<IEducation>
  ): Promise<IEducation | null>;

  delete(id: string): Promise<IEducation | null>;
}