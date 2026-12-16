import { ADMIN_ALLOWLIST, EDITOR_ALLOWLIST } from '$app/env/private';
import type { UserRole } from './types';

export const DOMAIN = 'gyarab.cz';
export const DOMAIN_REGEX = RegExp(DOMAIN.replaceAll('.', '\\.')).source;

const STUDENT_REGEX = RegExp(`^\\w+(-\\w+)?\\.\\w+\\.s@${DOMAIN_REGEX}$`, 'i');
export function isStudent(email: string) {
	return STUDENT_REGEX.test(email);
}

const STAFF_REGEX = RegExp(`^\\w+(-\\w+)?\\.\\w+@${DOMAIN_REGEX}$`, 'i');
export function isStaff(email: string) {
	return STAFF_REGEX.test(email);
}

const parseAllowlist = (value: string | undefined) =>
	new Set(
		(value || '')
			.split(',')
			.map((e) => e.trim().toLowerCase())
			.filter(Boolean),
	);

const EDITORS = parseAllowlist(EDITOR_ALLOWLIST);
const ADMINS = parseAllowlist(ADMIN_ALLOWLIST);

export function isEditor(email: string) {
	return EDITORS.has(email.toLowerCase());
}
export function isAdmin(email: string) {
	return ADMINS.has(email.toLowerCase());
}

export function isApprovedAccount(email: string, verified: boolean) {
	if (!verified) return false;
	return isStudent(email) || isStaff(email);
}

export function resolveRole(email: string, verified: boolean): UserRole | null {
	if (!verified) return null;
	if (isStudent(email)) return 'student';
	else if (isStaff(email)) return 'staff';
	else return null;
}
