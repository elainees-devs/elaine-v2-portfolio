import type { IProfile } from "@/shared/types/profile";

export interface IProfileRepository {
  findAll(): Promise<IProfile[]>;

  findById(id: string): Promise<IProfile | null>;

  findByKey(key: string): Promise<IProfile | null>;

  findPublished(): Promise<IProfile[]>;

  create(data: Partial<IProfile>): Promise<IProfile>;

  update(
    id: string,
    data: Partial<IProfile>
  ): Promise<IProfile | null>;

  delete(id: string): Promise<IProfile | null>;
}