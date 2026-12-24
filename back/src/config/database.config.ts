import { DataSourceOptions } from 'typeorm';
import { AppConfig } from './configuration';
import { MessageOrmEntity } from '../modules/messages/infrastructure/persistence/message.orm-entity';
import { CreateMessages1780000000000 } from './messages.migration';

export function databaseOptions(app: AppConfig): DataSourceOptions {
  const db = app.database;
  const common = {
    entities: [MessageOrmEntity],
    migrations: [CreateMessages1780000000000],
    logging: app.nodeEnv === 'development',
    synchronize: app.nodeEnv === 'development' && (db.type === 'sqlite' || !db.url),
  };
  if (db.type === 'sqlite')
    return {
      ...common,
      type: 'sqlite',
      database: app.nodeEnv === 'test' ? ':memory:' : 'vinculo.sqlite',
    };
  return {
    ...common,
    type: 'postgres',
    ...(db.url
      ? { url: db.url }
      : {
          host: db.host,
          port: db.port,
          username: db.username,
          password: db.password,
          database: db.database,
        }),
    ssl: db.ssl ? { rejectUnauthorized: false } : false,
  };
}
