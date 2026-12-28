import { m } from './paraglide/messages';

export const s = {
	createArticle: `${m.create()} ${m.article().toLowerCase()}`,
	publishArticle: `${m.publish()} ${m.article().toLowerCase()}`,
	editArticle: `${m.edit()} ${m.article().toLowerCase()}`,
	saveArticle: `${m.save()} ${m.article().toLowerCase()}`,
} as const;
