import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	GOOGLE_CLIENT_ID: {
		schema: (value) => value,
	},
	GOOGLE_CLIENT_SECRET: {
		schema: (value) => value,
	},
	BETTER_AUTH_URL: {
		schema: (value) => value,
	},
	BETTER_AUTH_SECRET: {
		schema: (value) => value,
	},
	DATABASE_URL: {
		schema: (value) => value,
	},
	EDITOR_ALLOWLIST: {
		schema: (value) => value,
	},
	ADMIN_ALLOWLIST: {
		schema: (value) => value,
	},
});
