import Message from "@/models/Message";
import type { IMessage } from "@/shared/types/message";
import type { IMessageRepository } from "./interfaces/message.repository.interface";

export class MessageRepository implements IMessageRepository {
  async findAll(): Promise<IMessage[]> {
    return Message.find()
      .sort({ createdAt: -1 })
      .exec();
  }

  async findById(id: string): Promise<IMessage | null> {
    return Message.findById(id).exec();
  }

  async findByStatus(
    status: IMessage["status"]
  ): Promise<IMessage[]> {
    return Message.find({ status })
      .sort({ createdAt: -1 })
      .exec();
  }

  async create(data: Partial<IMessage>): Promise<IMessage> {
    return Message.create(data);
  }

  async update(
    id: string,
    data: Partial<IMessage>
  ): Promise<IMessage | null> {
    return Message.findByIdAndUpdate(
      id,
      { $set: data },
      {
        new: true,
        runValidators: true,
      }
    ).exec();
  }

  async delete(id: string): Promise<IMessage | null> {
    return Message.findByIdAndDelete(id).exec();
  }
}