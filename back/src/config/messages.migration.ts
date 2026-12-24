import { MigrationInterface, QueryRunner } from 'typeorm';
export class CreateMessages1780000000000 implements MigrationInterface {
  async up(query: QueryRunner) {
    const sqlite = query.connection.options.type === 'sqlite';
    const time = sqlite ? 'datetime' : 'timestamptz';
    await query.query(`CREATE TABLE IF NOT EXISTS t_vinculo_message (
 id ${sqlite ? 'varchar' : 'uuid'} PRIMARY KEY NOT NULL, message text NOT NULL,
 sub_caption text, event_name varchar(255), date ${time} NOT NULL DEFAULT CURRENT_TIMESTAMP,
 expired_at ${time}, is_enabled boolean NOT NULL DEFAULT true)`);
    await query.query(
      'CREATE INDEX IF NOT EXISTS idx_message_date_id ON t_vinculo_message (date, id)',
    );
  }
  async down() {
    throw new Error('Baseline may predate migration history. Restore from backup instead.');
  }
}
