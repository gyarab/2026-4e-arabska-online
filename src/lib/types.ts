import type { createAuth } from './server/auth-config';

export type AuthUser = Awaited<
	ReturnType<typeof createAuth>
>['$Infer']['Session']['user'];

export type UserRole = 'student' | 'staff' | 'editor' | 'admin';
