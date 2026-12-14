import { ADMIN_ALLOWLIST, EDITOR_ALLOWLIST } from '$app/env/private';
import type { UserRole } from './types';

export const DOMAIN = 'gyarab.cz';

export function isStudent(email: string, verified: boolean) {
	const [name, host] = email.toLowerCase().split('@', 2);
	return verified && /^\w+(-\w+)?\.\w+\.s$/.test(name) && host === DOMAIN.toLowerCase();
}

export function isStaff(email: string, verified: boolean) {
	const [name, host] = email.toLowerCase().split('@', 2);
	return verified && /^\w+\.\w+$/.test(name) && host === DOMAIN.toLowerCase();
}

export function isEditor(email: string) {
	return (EDITOR_ALLOWLIST || '')
		.split(',')
		.map((e) => e.trim().toLowerCase())
		.includes(email?.toLowerCase());
}

export function isAdmin(email: string) {
	return (ADMIN_ALLOWLIST || '')
		.split(',')
		.map((e) => e.trim().toLowerCase())
		.includes(email?.toLowerCase());
}

export function isApprovedAccount(email: string, verified: boolean) {
	return isStudent(email, verified) || isStaff(email, verified);
}

export function resolveRole(email: string, verified: boolean): UserRole | null {
	if (verified == false) return null;

	if (isAdmin(email)) return 'admin';
	if (isEditor(email)) return 'editor';
	else if (isStudent(email, verified)) return 'student';
	else if (isStaff(email, verified)) return 'staff';
	else return null;
}
