import type { BetterAuthOptions } from 'better-auth';

export const authUserFields = {
	initials: {
		type: 'string',
		required: false,
		input: false,
	},
	class: {
		type: 'string',
		required: true,
		defaultValue: '',
	},
	role: {
		type: 'string',
		required: true,
		defaultValue: 'student',
		input: false,
	},
} as const satisfies NonNullable<BetterAuthOptions['user']>['additionalFields'];
