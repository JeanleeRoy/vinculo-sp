import 'dotenv/config';
import { Entity, Index, PrimaryColumn, Column, BeforeInsert } from 'typeorm';
import { v7 as uuidv7 } from 'uuid';

@Index('idx_message_date_id', ['date', 'id'])
@Entity({ name: 't_vinculo_message' })
export class MessageOrmEntity {
  @PrimaryColumn({ name: 'id', type: 'uuid' })
  id: string;

  @Column({ name: 'message', type: 'text' })
  message: string;

  @Column({ name: 'sub_caption', type: 'text', nullable: true })
  sub_caption: string | null;

  @Column({ name: 'event_name', type: 'varchar', length: 255, nullable: true })
  event_name: string | null;

  @Column({
    name: 'date',
    type: process.env.DATABASE_TYPE === 'sqlite' ? 'datetime' : 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP',
  })
  date: Date;

  @Column({
    name: 'expired_at',
    type: process.env.DATABASE_TYPE === 'sqlite' ? 'datetime' : 'timestamptz',
    nullable: true,
  })
  expired_at: Date | null;

  @Column({ name: 'is_enabled', type: 'boolean', default: true })
  is_enabled: boolean;

  @BeforeInsert()
  generateDefaults(): void {
    if (!this.id) {
      this.id = uuidv7();
    }
  }
}
