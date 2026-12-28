import { m } from './paraglide/messages';

export const s = {
	createArticle: `${m.create()} ${m.article().toLowerCase()}`,
	editArticle: `${m.edit()} ${m.article().toLowerCase()}`,
} as const;
