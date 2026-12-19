import { drizzle } from 'drizzle-orm/node-postgres';
import { attachDatabasePool } from '@vercel/functions';
import { Pool, type PoolConfig } from 'pg';
import dns from 'dns';
import { env } from '../config/env.js';
import * as schema from './schema.js';

const connectionString = process.env.DATABASE_URL_POOLED ?? env.DATABASE_URL;
const isLocalDb = connectionString.includes('localhost') || connectionString.includes('127.0.0.1');

async function createPoolConfig(): Promise<PoolConfig> {
  if (process.env.VERCEL || isLocalDb) {
    return {
      connectionString,
      ssl: isLocalDb ? undefined : { rejectUnauthorized: false },
    };
  }

  try {
    const u = new URL(connectionString);
    try {
      await dns.promises.lookup(u.hostname);
      return {
        connectionString,
        ssl: { rejectUnauthorized: false },
      };
    } catch {
      // Fallback to public DNS if local router/hotspot DNS refuses cloud DB hostnames
      const resolver = new dns.promises.Resolver();
      resolver.setServers(['1.1.1.1', '8.8.8.8']);
      const [ip] = await resolver.resolve4(u.hostname);
      if (ip) {
        return {
          host: ip,
          port: Number(u.port || 5432),
          user: decodeURIComponent(u.username),
          password: decodeURIComponent(u.password),
          database: u.pathname.replace(/^\//, ''),
          ssl: { rejectUnauthorized: false, servername: u.hostname },
        };
      }
    }
  } catch {
    // Fall back to default connectionString
  }

  return {
    connectionString,
    ssl: { rejectUnauthorized: false },
  };
}

const pool = new Pool(await createPoolConfig());
attachDatabasePool(pool);

export const db = drizzle(pool, { schema });
