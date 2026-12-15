import type { createAuth } from './server/auth-config';

export type AuthUser = Awaited<
	ReturnType<typeof createAuth>
>['$Infer']['Session']['user'];

const USER_ROLES = ['student', 'staff'] as const;
export type UserRole = (typeof USER_ROLES)[number] & {};

export function isUserRole(value: unknown): value is UserRole {
	return USER_ROLES.some((role) => role === value);
}

export type ArticleCard = {
	slug: string;
	title: string;
	excerpt: string | null;
	summary: string | null;
	publishedAt: Date | null;
};
