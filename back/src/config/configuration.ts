export interface DatabaseConfig {
  type: 'postgres' | 'sqlite';
  url?: string;
  host?: string;
  port?: number;
  username?: string;
  password?: string;
  database?: string;
  ssl?: boolean;
}

export interface AppConfig {
  port: number;
  nodeEnv: string;
  database: DatabaseConfig;
  corsOrigin: string;
  throttleTtl: number;
  throttleLimit: number;
  supabase?: {
    url?: string;
    anonKey?: string;
  };
}

export default (): { app: AppConfig } => {
  if (!['sqlite', 'postgres'].includes(process.env.DATABASE_TYPE ?? 'postgres'))
    throw new Error('Invalid DATABASE_TYPE');
  for (const key of ['PORT', 'DATABASE_PORT', 'THROTTLE_LIMIT', 'THROTTLE_TTL']) {
    const value = process.env[key];
    if (
      value !== undefined &&
      (!/^\d+$/.test(value) ||
        !Number.isSafeInteger(Number(value)) ||
        Number(value) < 1 ||
        (key.endsWith('PORT') && Number(value) > 65535))
    )
      throw new Error('Invalid ' + key);
  }
  return {
    app: {
      port: parseInt(process.env.PORT || '3000', 10),
      nodeEnv: process.env.NODE_ENV || 'development',
      corsOrigin: process.env.CORS_ORIGIN || '*',
      throttleTtl: parseInt(process.env.THROTTLE_TTL || '60000', 10),
      throttleLimit: parseInt(process.env.THROTTLE_LIMIT || '100', 10),
      database: {
        type: (process.env.DATABASE_TYPE as 'postgres' | 'sqlite') || 'postgres',
        url: process.env.DATABASE_URL,
        host: process.env.DATABASE_HOST || 'localhost',
        port: parseInt(process.env.DATABASE_PORT || '5432', 10),
        username: process.env.DATABASE_USER || 'postgres',
        password: process.env.DATABASE_PASSWORD || '',
        database: process.env.DATABASE_NAME || 'vinculo-db',
        ssl: process.env.DATABASE_SSL !== 'false',
      },
      supabase: {
        url: process.env.SUPABASE_URL,
        anonKey: process.env.SUPABASE_ANON_KEY,
      },
    },
  };
};
