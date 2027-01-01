import Project from "@/models/Project";
import type { IProject } from "@/shared/types/project";
import type { IProjectRepository } from "@/repositories/interfaces/project.repository.interface";

export class ProjectRepository implements IProjectRepository {
  async create(
    data: Omit<IProject, "_id" | "createdAt" | "updatedAt">
  ): Promise<IProject> {
    return Project.create(data);
  }

  async findById(id: string): Promise<IProject | null> {
    return Project.findById(id).exec();
  }

  async findBySlug(slug: string): Promise<IProject | null> {
    return Project.findOne({ slug: slug.trim() }).exec();
  }

  async findMany(): Promise<IProject[]> {
    return Project.find()
      .sort({ displayOrder: 1 })
      .exec();
  }

  async findPublished(): Promise<IProject[]> {
    return Project.find({ isPublished: true })
      .sort({ displayOrder: 1 })
      .exec();
  }

  async findFeatured(): Promise<IProject[]> {
    return Project.find({
      featured: true,
      isPublished: true,
    })
      .sort({ displayOrder: 1 })
      .exec();
  }

  async findByCategory(category: string): Promise<IProject[]> {
    return Project.find({
      category: category.trim(),
      isPublished: true,
    })
      .sort({ displayOrder: 1 })
      .exec();
  }

  async updateById(
    id: string,
    data: Partial<IProject>
  ): Promise<IProject | null> {
    return Project.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    }).exec();
  }

  async deleteById(id: string): Promise<IProject | null> {
    return Project.findByIdAndDelete(id).exec();
  }

  async exists(id: string): Promise<boolean> {
    return (await Project.exists({ _id: id })) !== null;
  }

  async slugExists(slug: string): Promise<boolean> {
    return (await Project.exists({ slug: slug.trim() })) !== null;
  }
}