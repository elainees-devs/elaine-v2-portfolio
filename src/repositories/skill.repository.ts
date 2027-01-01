import Skill from "@/models/Skill";
import type { ISkill } from "@/shared/types/skill";
import { ISkillRepository } from "./interfaces/skill.repository.interfaces";


export class SkillRepository implements ISkillRepository {
  async create(
    data: Omit<ISkill, "_id" | "createdAt" | "updatedAt">
  ): Promise<ISkill> {
    return Skill.create(data);
  }

  async findById(id: string): Promise<ISkill | null> {
    return Skill.findById(id).exec();
  }

  async findByName(name: string): Promise<ISkill | null> {
    return Skill.findOne({
      name: name.trim(),
    }).exec();
  }

  async findMany(): Promise<ISkill[]> {
    return Skill.find()
      .sort({ displayOrder: 1 })
      .exec();
  }

  async findPublished(): Promise<ISkill[]> {
    return Skill.find({ isPublished: true })
      .sort({ displayOrder: 1 })
      .exec();
  }

  async findByCategory(category: string): Promise<ISkill[]> {
    return Skill.find({
      category: category.trim(),
    })
      .sort({ displayOrder: 1 })
      .exec();
  }

  async updateById(
    id: string,
    data: Partial<ISkill>
  ): Promise<ISkill | null> {
    return Skill.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    }).exec();
  }

  async deleteById(id: string): Promise<ISkill | null> {
    return Skill.findByIdAndDelete(id).exec();
  }

  async exists(id: string): Promise<boolean> {
    return (await Skill.exists({ _id: id })) !== null;
  }
}