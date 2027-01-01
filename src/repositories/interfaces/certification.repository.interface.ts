import type { ICertification } from "@/shared/types/certification";

export interface ICertificationRepository {
  findAll(): Promise<ICertification[]>;

  findById(id: string): Promise<ICertification | null>;

  findPublished(): Promise<ICertification[]>;

  create(data: Partial<ICertification>): Promise<ICertification>;

  update(
    id: string,
    data: Partial<ICertification>
  ): Promise<ICertification | null>;

  delete(id: string): Promise<ICertification | null>;
}