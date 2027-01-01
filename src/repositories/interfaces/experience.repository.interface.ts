import type { IExperience } from "@/shared/types/experience";

export interface IExperienceRepository {
  findAll(): Promise<IExperience[]>;

  findById(id: string): Promise<IExperience | null>;

  findPublished(): Promise<IExperience[]>;

  create(data: Partial<IExperience>): Promise<IExperience>;

  update(
    id: string,
    data: Partial<IExperience>
  ): Promise<IExperience | null>;

  delete(id: string): Promise<IExperience | null>;
}