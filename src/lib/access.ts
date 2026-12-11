import * as env from '$app/env/private';

export const DOMAIN = 'gyarab.cz';

export function isStudent(email: string, verified: boolean) {
	const [name, host] = email.toLowerCase().split('@', 2);
	return verified && /^\w+\.\w+\.s$/.test(name) && host === DOMAIN.toLowerCase();
}

export function isTeacher(email: string, verified: boolean) {
	const [name, host] = email.toLowerCase().split('@', 2);
	return verified && /^\w+\.\w+$/.test(name) && host === DOMAIN.toLowerCase();
}

export function isApprovedAccount(email: string, verified: boolean) {
	return isStudent(email, verified) || isTeacher(email, verified);
}

export function isEditor(email: string, verified: boolean) {
	return (
		verified &&
		(env.EDITOR_EMAIL_ALLOWLIST || '')
			.split(',')
			.map((e) => e.trim().toLowerCase())
			.includes(email?.toLowerCase())
	);
}

export function getInitials(name: string) {
	return name
		.trim()
		.split(/\s+/, 2)
		.map((part) => part[0].toUpperCase())
		.join('');
}
