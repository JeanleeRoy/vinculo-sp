import 'dotenv/config';
import { DataSource } from 'typeorm';
import configuration from './configuration';
import { databaseOptions } from './database.config';
export default new DataSource({ ...databaseOptions(configuration().app), synchronize: false });
