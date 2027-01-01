import { isAdmin } from '$lib/access';
import { isUserRole } from '$lib/types';
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals }) => {
	const isUser = isUserRole(locals.user?.role);
	const isAllowed = isAdmin(locals.user?.email ?? '');
	console.debug(isUser, isAllowed);
	if (!isUser || !isAllowed) error(403, `Forbidden`);

	const memoryUsage = process.memoryUsage();
	const mb = (b: number) => (b / 1024 / 1024).toFixed(2);
	return {
		memory: {
			rss: mb(memoryUsage.rss),
			heapUsed: mb(memoryUsage.heapUsed),
			heapTotal: mb(memoryUsage.heapTotal),
		},
		memoryUnit: 'MB',
	};
};
