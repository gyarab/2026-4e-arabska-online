import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) return { user: null, session: null };
	return { user: locals.user, session: locals.session };
};
