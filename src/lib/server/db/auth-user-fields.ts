export const authUserFields = {
	initials: {
		type: 'string',
		required: true,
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
	},
} as const;
