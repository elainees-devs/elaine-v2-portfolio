import SiteContent from "@/models/SiteContent";
import type { ISiteContent } from "@/shared/types/site-content";
import type { ISiteContentRepository } from "./interfaces/site-content.repository.interface";

export class SiteContentRepository implements ISiteContentRepository {
  async findAll(): Promise<ISiteContent[]> {
    return SiteContent.find()
      .sort({ section: 1, createdAt: -1 })
      .exec();
  }

  async findById(id: string): Promise<ISiteContent | null> {
    return SiteContent.findById(id).exec();
  }

  async findByKey(key: string): Promise<ISiteContent | null> {
    return SiteContent.findOne({
      key: key.toLowerCase().trim(),
    }).exec();
  }

  async findBySection(section: string): Promise<ISiteContent[]> {
    return SiteContent.find({
      section: section.trim(),
    })
      .sort({ createdAt: -1 })
      .exec();
  }

  async findPublished(): Promise<ISiteContent[]> {
    return SiteContent.find({ isPublished: true })
      .sort({ section: 1, createdAt: -1 })
      .exec();
  }

  async findPublishedBySection(
    section: string
  ): Promise<ISiteContent[]> {
    return SiteContent.find({
      section: section.trim(),
      isPublished: true,
    })
      .sort({ createdAt: -1 })
      .exec();
  }

  async create(data: Partial<ISiteContent>): Promise<ISiteContent> {
    return SiteContent.create(data);
  }

  async update(
    id: string,
    data: Partial<ISiteContent>
  ): Promise<ISiteContent | null> {
    return SiteContent.findByIdAndUpdate(
      id,
      { $set: data },
      {
        new: true,
        runValidators: true,
      }
    ).exec();
  }

  async delete(id: string): Promise<ISiteContent | null> {
    return SiteContent.findByIdAndDelete(id).exec();
  }
}