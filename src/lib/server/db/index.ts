import * as env from '$app/env/private';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

if (!env.DATABASE_URL) throw new Error('DATABASE_URL is not set');

const dbUrl = new URL(env.DATABASE_URL);
const isRequired =
	dbUrl.hostname !== 'localhost' && dbUrl.searchParams.get('sslmode') !== 'disable';

const client = postgres(env.DATABASE_URL, {
	max: 10,
	ssl: isRequired ? 'require' : false,
});

export const db = drizzle(client, { schema });
