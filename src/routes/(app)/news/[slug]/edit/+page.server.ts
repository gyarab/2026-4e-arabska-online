import { isAdmin, isEditor } from '$lib/access';
import { db } from '$lib/server/db';
import { news_article, news_revision } from '$lib/server/db/news.schema';
import { redirect } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params }) => {
	if (!isEditor(locals.user?.email ?? '') && !isAdmin(locals.user?.email ?? ''))
		redirect(303, '/news');

	const article = await db.query.news_article.findFirst({
		where: eq(news_article.slug, params.slug),
	});

	if (!article) redirect(303, '/news');

	const draft = await db.query.news_revision.findFirst({
		where: (revision, { and, eq, isNull }) =>
			and(eq(revision.articleId, article.id), isNull(revision.publishedAt)),
	});

	const published = article.publishedId
		? await db.query.news_revision.findFirst({
				where: eq(news_revision.id, article.publishedId),
			})
		: null;

	return {
		article,
		revision: draft ?? published ?? null,
	};
};
