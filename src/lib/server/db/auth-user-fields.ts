import type { BetterAuthOptions } from 'better-auth';

export const authUserFields = {
	role: {
		type: 'string',
		required: true,
		defaultValue: 'student',
		input: false,
	},
	class: {
		type: 'string',
		required: true,
		defaultValue: '',
	},
} as const satisfies NonNullable<BetterAuthOptions['user']>['additionalFields'];
