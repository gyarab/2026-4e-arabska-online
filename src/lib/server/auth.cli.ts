import { betterAuth, env, type BetterAuthOptions } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { authUserFields } from './db/auth-user-fields';
import * as schema from './db/schema';

const client = postgres(env.DATABASE_URL!, {
	ssl: false,
});
const database = drizzle(client, { schema });

export const auth = betterAuth({
	appName: 'Arabska Online',
	baseURL: env.BETTER_AUTH_URL,
	secret: env.BETTER_AUTH_SECRET,
	database: drizzleAdapter(database, { provider: 'pg' }),

	user: {
		modelName: 'auth_user',
		additionalFields: authUserFields,
	},
	session: {
		modelName: 'auth_session',
	},
	socialProviders: {
		google: {
			clientId: env.GOOGLE_CLIENT_ID!,
			clientSecret: env.GOOGLE_CLIENT_SECRET,
			hd: 'gyarab.cz',
			prompt: 'select_account',
			disableIdTokenSignIn: true,
			requireEmailVerification: true,
			overrideUserInfoOnSignIn: true,
		},
	},
} satisfies BetterAuthOptions);
