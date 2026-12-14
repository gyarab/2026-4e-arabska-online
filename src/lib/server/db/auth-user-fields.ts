import type { BetterAuthOptions } from 'better-auth';

export const authUserFields = {
	role: {
		type: 'string',
		required: true,
	},
	class: {
		type: 'string',
		required: true,
		defaultValue: '',
	},
} as const satisfies NonNullable<BetterAuthOptions['user']>['additionalFields'];
