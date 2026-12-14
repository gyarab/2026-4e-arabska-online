import { isAdmin } from '$lib/access';
import { isUserRole } from '$lib/types';
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals }) => {
	const isUser = isUserRole(locals.user?.role);
	const isAllowed = isAdmin(locals.user?.email ?? '');
	console.debug(isUser, isAllowed);
	if (!isUser || !isAllowed) error(403, `Forbidden`);
};
