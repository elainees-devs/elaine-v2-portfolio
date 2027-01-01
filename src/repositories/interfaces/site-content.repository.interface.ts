import type { ISiteContent } from "@/shared/types/site-content";

export interface ISiteContentRepository {
  findAll(): Promise<ISiteContent[]>;

  findById(id: string): Promise<ISiteContent | null>;

  findByKey(key: string): Promise<ISiteContent | null>;

  findBySection(section: string): Promise<ISiteContent[]>;

  findPublished(): Promise<ISiteContent[]>;

  findPublishedBySection(section: string): Promise<ISiteContent[]>;

  create(data: Partial<ISiteContent>): Promise<ISiteContent>;

  update(
    id: string,
    data: Partial<ISiteContent>
  ): Promise<ISiteContent | null>;

  delete(id: string): Promise<ISiteContent | null>;
}