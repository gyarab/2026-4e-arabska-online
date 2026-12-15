import { isAdmin } from '$lib/access';
import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals }) => {
	if (!locals.user) redirect(303, '/login');
	const { user, session } = locals;
	return { user, session, isAdmin: isAdmin(user.email) };
};
