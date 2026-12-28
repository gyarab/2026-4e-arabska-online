import { m } from '$lib/paraglide/messages';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ data }) => ({
	...data,
	topbarTitle: m.prestigious_student(),
});
