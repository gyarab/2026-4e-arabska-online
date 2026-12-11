import * as env from '$app/env/private';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

if (!env.DATABASE_URL) throw new Error('DATABASE_URL is not set');

const isLocal = env.DATABASE_URL.includes('localhost')
const client = postgres(env.DATABASE_URL, {
    max: 10,
    ssl: isLocal ? false : 'require'
});

export const db = drizzle(client, { schema });
