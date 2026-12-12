import {
	DOMAIN,
	isApprovedAccount,
	isEditor,
	isTeacher as isStaff,
	isStudent,
} from '$lib/access';
import { betterAuth, type BetterAuthOptions, type BetterAuthPlugin } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { getMigrations } from 'better-auth/db/migration';
import { authUserFields } from './db/auth-user-fields';
import { getInitials } from '$lib/helpers';

export interface AuthSettings {
	baseURL: string;
	secret: string;
	clientId: string;
	clientSecret: string;
	plugins?: BetterAuthPlugin[];
	migrate: boolean;
}

export async function createAuth(
	database: BetterAuthOptions['database'],
	settings: AuthSettings,
) {
	const options = {
		appName: 'Arabska Online',
		baseURL: settings.baseURL,
		secret: settings.secret,
		database: drizzleAdapter(database, { provider: 'pg' }),
		trustedOrigins: [settings.baseURL],
		advanced: { ipAddress: { ipAddressHeaders: ['x-ao-client-ip'] } },
		user: {
			modelName: 'auth_user',
			additionalFields: authUserFields,
			validateUserInfo: ({ user, source }) => {
				if (
					source.method !== 'oauth' ||
					source.oauth?.providerId !== 'google' ||
					!isApprovedAccount(user.email || '', user.emailVerified === true)
				)
					return {
						error: 'email_not_allowed',
						errorDescription: `Use a verified @${DOMAIN} Google account.`,
					};
			},
		},
		session: {
			modelName: 'auth_session',
			// expiresIn: 7 * 3600,
			// updateAge: 86400,
			cookieCache: { enabled: false },
		},
		socialProviders: {
			google: {
				clientId: settings.clientId,
				clientSecret: settings.clientSecret,
				hd: DOMAIN,
				prompt: 'select_account',
				disableIdTokenSignIn: true,
				requireEmailVerification: true,
				overrideUserInfoOnSignIn: true,
				mapProfileToUser: (profile) => {
					const email = profile.email.trim().toLowerCase();
					const verified = profile.email_verified === true;
					let role: 'student' | 'staff' | 'editor' = 'student';

					if (isEditor(email, verified)) role = 'editor';
					else if (isStaff(email, verified)) role = 'staff';

					return {
						initials: getInitials(profile.name),
						class: '',
						role,
					};
				},
			},
		},
		databaseHooks: {
			user: {
				create: {
					before: async (user) => {
						const email = user.email.trim().toLowerCase();
						const verified = user.emailVerified === true;
						let role: 'student' | 'staff' | 'editor';

						if (isEditor(email, verified)) role = 'editor';
						else if (isStudent(email, verified)) role = 'student';
						else if (isStaff(email, verified)) role = 'staff';
						else return false;

						return {
							data: {
								initials: getInitials(user.name),
								class: '',
								role,
							},
						};
					},
				},
			},
		},
		rateLimit: { enabled: true, window: 60, max: 60 },
		onAPIError: { errorURL: `${settings.baseURL}/login` },
		plugins: settings.plugins,
	} satisfies BetterAuthOptions;

	if (settings.migrate) await (await getMigrations(options)).runMigrations();

	const auth = betterAuth(options);
	await (await auth.$context).explicitSchemaCheck?.();
	return auth;
}
