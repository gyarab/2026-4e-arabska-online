import { m } from "$lib/paraglide/messages";
import type { PageLoad } from "../about/$types";

export const load: PageLoad = () => ({
    topbarTitle: m.news_title()
});
