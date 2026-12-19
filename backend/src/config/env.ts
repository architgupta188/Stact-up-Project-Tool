import { z } from 'zod';
import * as dotenv from 'dotenv';
import path from 'path';
import { existsSync } from 'fs';

const PLACEHOLDER = 'enter your api';

if (!process.env.VERCEL) {
  dotenv.config();
  // Strip placeholder strings from .env so .env.local or schema defaults can take over
  for (const key of Object.keys(process.env)) {
    if (process.env[key]?.trim().toLowerCase() === PLACEHOLDER) {
      delete process.env[key];
    }
  }
  const rootEnvLocal = path.resolve(process.cwd(), '../.env.local');
  if (existsSync(rootEnvLocal)) {
    dotenv.config({ path: rootEnvLocal });
  }
}

const cleanEnv = (val: unknown) =>
  typeof val === 'string' && val.trim().toLowerCase() === PLACEHOLDER ? undefined : val;

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.string().default('3000'),
  FRONTEND_URL: z.preprocess(cleanEnv, z.string().default('http://localhost:5173')),
  DATABASE_URL: z.preprocess(
    cleanEnv,
    z.string().min(1).default('postgres://postgres:postgres@localhost:5432/ventureiq')
  ),
  JWT_SECRET: z.preprocess(
    cleanEnv,
    z.string().min(32).default('super-secret-key-that-is-at-least-32-chars-long')
  ),
  JWT_REFRESH_SECRET: z.preprocess(
    cleanEnv,
    z.string().min(32).default('another-super-secret-key-that-is-at-least-32-chars-long')
  ),
  GEMINI_API_KEY: z.preprocess(cleanEnv, z.string().default('')),
  NEWS_API_KEY: z.preprocess(cleanEnv, z.string().default('')),
});

export const env = envSchema.parse(process.env);
