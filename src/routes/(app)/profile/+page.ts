import { m } from '$lib/paraglide/messages';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ data }) => ({
	topbarTitle: m.profile(),
	user: data.user,
	session: data.session,
});
