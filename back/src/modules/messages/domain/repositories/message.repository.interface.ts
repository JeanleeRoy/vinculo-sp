import type { Page } from '../../../../common/utils/pagination';
import { MessageDomainEntity } from '../entities/message.domain-entity';

export interface CreateMessageData {
  message: string;
  subCaption?: string | null;
  eventName?: string | null;
  date: Date;
  expiredAt?: Date | null;
  isEnabled: boolean;
}

export interface IMessageRepository {
  findAll(page?: Page): Promise<MessageDomainEntity[]>;
  findById(id: string): Promise<MessageDomainEntity | null>;
  findActive(page?: Page): Promise<MessageDomainEntity[]>;
  create(data: CreateMessageData): Promise<MessageDomainEntity>;
}
