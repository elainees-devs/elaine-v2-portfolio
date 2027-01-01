import type { IMessage } from "@/shared/types/message";

export interface IMessageRepository {
  findAll(): Promise<IMessage[]>;

  findById(id: string): Promise<IMessage | null>;

  findByStatus(status: IMessage["status"]): Promise<IMessage[]>;

  create(data: Partial<IMessage>): Promise<IMessage>;

  update(
    id: string,
    data: Partial<IMessage>
  ): Promise<IMessage | null>;

  delete(id: string): Promise<IMessage | null>;
}