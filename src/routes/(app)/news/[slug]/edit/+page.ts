import { s } from '$lib/strings';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ data }) => ({
	...data,
	topbarTitle: s.editArticle,
	hideNavbar: true,
});
