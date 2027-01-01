import type { ISkill } from "@/shared/types/skill";

export interface ISkillRepository {
  create(data: Omit<ISkill, "_id" | "createdAt" | "updatedAt">): Promise<ISkill>;

  findById(id: string): Promise<ISkill | null>;

  findByName(name: string): Promise<ISkill | null>;

  findMany(): Promise<ISkill[]>;

  findPublished(): Promise<ISkill[]>;

  findByCategory(category: string): Promise<ISkill[]>;

  updateById(
    id: string,
    data: Partial<ISkill>
  ): Promise<ISkill | null>;

  deleteById(id: string): Promise<ISkill | null>;

  exists(id: string): Promise<boolean>;
}