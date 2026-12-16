import type { BetterAuthOptions } from 'better-auth';

export const authUserFields = {
	role: {
		type: 'string',
		required: false,
		input: false,
	},
	class: {
		type: 'string',
		required: true,
		defaultValue: '',
		input: false,
	},
} as const satisfies NonNullable<BetterAuthOptions['user']>['additionalFields'];
