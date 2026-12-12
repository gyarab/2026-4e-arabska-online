import { EDITOR_EMAIL_ALLOWLIST } from '$app/env/private';

export const DOMAIN = 'gyarab.cz';

export function isStudent(email: string, verified: boolean) {
	const [name, host] = email.toLowerCase().split('@', 2);
	return verified && /^\w+(-\w+)?\.\w+\.s$/.test(name) && host === DOMAIN.toLowerCase();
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
		(EDITOR_EMAIL_ALLOWLIST || '')
			.split(',')
			.map((e) => e.trim().toLowerCase())
			.includes(email?.toLowerCase())
	);
}
