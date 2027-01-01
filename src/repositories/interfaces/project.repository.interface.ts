import type { IProject } from "@/shared/types/project";

export interface IProjectRepository {
  create(
    data: Omit<IProject, "_id" | "createdAt" | "updatedAt">
  ): Promise<IProject>;

  findById(id: string): Promise<IProject | null>;

  findBySlug(slug: string): Promise<IProject | null>;

  findMany(): Promise<IProject[]>;

  findPublished(): Promise<IProject[]>;

  findFeatured(): Promise<IProject[]>;

  findByCategory(category: string): Promise<IProject[]>;

  updateById(
    id: string,
    data: Partial<IProject>
  ): Promise<IProject | null>;

  deleteById(id: string): Promise<IProject | null>;

  exists(id: string): Promise<boolean>;

  slugExists(slug: string): Promise<boolean>;
}