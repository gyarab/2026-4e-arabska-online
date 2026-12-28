import { s } from '$lib/strings';
import type { PageLoad } from './$types';

export const load: PageLoad = () => ({
	topbarTitle: s.createArticle,
	hideNavbar: true,
});
