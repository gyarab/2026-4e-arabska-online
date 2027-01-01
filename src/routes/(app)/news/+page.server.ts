import { isAdmin, isEditor } from '$lib/access';
import { db } from '$lib/server/db';
import {
	news_article,
	news_revision,
	type NewsVisibility,
} from '$lib/server/db/news.schema';
import { and, desc, eq, inArray, isNotNull, isNull } from 'drizzle-orm';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent }) => {
	const layoutData = await parent();
	const allowedVisibilities: NewsVisibility[] = layoutData.user
		? ['public', 'school']
		: ['public'];

	const articles = await db
		.select({
			slug: news_article.slug,
			title: news_revision.title,
			excerpt: news_revision.excerpt,
			summary: news_revision.summary,
			publishedAt: news_revision.publishedAt,
		})
		.from(news_article)
		.innerJoin(news_revision, eq(news_article.publishedId, news_revision.id))
		.where(
			and(
				inArray(news_revision.visibility, allowedVisibilities),
				isNotNull(news_revision.publishedAt),
			),
		)
		.orderBy(desc(news_revision.publishedAt));

	const user = locals.user;
	const canEdit: boolean = isEditor(user?.email ?? '') || isAdmin(user?.email ?? '');

	const editorArticles = canEdit
		? await db
				.select({
					revisionId: news_revision.id,
					slug: news_article.slug,
					title: news_revision.title,
					excerpt: news_revision.excerpt,
					summary: news_revision.summary,
					publishedAt: news_revision.publishedAt,
				})
				.from(news_article)
				.innerJoin(
					news_revision,
					and(
						eq(news_article.id, news_revision.articleId),
						isNull(news_revision.publishedAt),
					),
				)
				.orderBy(desc(news_revision.updatedAt))
		: null;

	return {
		articles,
		isEditor: canEdit,
		editorArticles,
	};
};
