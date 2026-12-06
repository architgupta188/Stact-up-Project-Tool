import { drizzle } from 'drizzle-orm/node-postgres';
import { attachDatabasePool } from '@vercel/functions';
import { Pool } from 'pg';
import { env } from '../config/env.js';
import * as schema from './schema.js';
const connectionString = process.env.DATABASE_URL_POOLED ?? env.DATABASE_URL;
const isLocalDb = connectionString.includes('localhost') || connectionString.includes('127.0.0.1');
const pool = new Pool({
    connectionString,
    ssl: isLocalDb ? undefined : { rejectUnauthorized: false },
});
attachDatabasePool(pool);
export const db = drizzle(pool, { schema });
//# sourceMappingURL=index.js.map