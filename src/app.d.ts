import type { AuthUser } from '$lib/types';
import type { Session } from 'better-auth';

// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		interface Locals {
			user: AuthUser | null;
			session: Session | null;
		}

		// interface Error {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
	const __BUILD_TIME__: string;
	type ShareData2 = Omit<ShareData, 'text'> & Required<Pick<ShareData, 'text'>>;
}

export {};
