import { resolve } from '$app/paths';
import { isAdmin, isEditor } from '$lib/access';
import { db } from '$lib/server/db';
import { news_article, news_revision } from '$lib/server/db/news.schema';
import { parseNewsForm } from '$lib/server/news';
import { fail, redirect } from '@sveltejs/kit';
import { and, eq, isNull } from 'drizzle-orm';
import type { Actions, PageServerLoad } from './$types';

export const actions: Actions = {
	save: async ({ request, locals, params }) => {
		const user = locals.user;
		if (!user || (!isEditor(user.email ?? '') && !isAdmin(user.email ?? '')))
			return fail(403);

		const article = await db.query.news_article.findFirst({
			where: eq(news_article.slug, params.slug),
		});
		if (!article) return fail(404);

		const parsed = parseNewsForm(await request.formData());
		if (!parsed.ok) return fail(400, { error: parsed.error });

		const { title, slug, visibility, content } = parsed;
		console.debug('test save edit');

		await db.transaction(async (tx) => {
			await tx
				.update(news_article)
				.set({ slug: slug })
				.where(eq(news_article.id, article.id));

			const draft = await tx.query.news_revision.findFirst({
				where: (revision) =>
					and(eq(revision.articleId, article.id), isNull(revision.publishedAt)),
			});

			if (draft)
				await tx
					.update(news_revision)
					.set({ authorId: user.id, title, content, visibility })
					.where(eq(news_revision.id, draft.id));
			else
				await tx.insert(news_revision).values({
					authorId: user.id,
					articleId: article.id,
					title,
					content,
					visibility,
				});
		});
		redirect(303, resolve('/(app)/news/[slug]/edit', { slug }));
	},
	publish: async ({ locals, params }) => {
		const user = locals.user;
		if (!user || (!isEditor(user.email ?? '') && !isAdmin(user.email ?? '')))
			return fail(403);

		const article = await db.query.news_article.findFirst({
			where: eq(news_article.slug, params.slug),
		});
		if (!article) return fail(404);

		const published = await db.transaction(async (tx) => {
			const draft = await tx.query.news_revision.findFirst({
				where: (revision) =>
					and(eq(revision.articleId, article.id), isNull(revision.publishedAt)),
			});
			if (!draft) return null;

			const [revision] = await tx
				.update(news_revision)
				.set({ publishedAt: new Date() })
				.where(and(eq(news_revision.id, draft.id), isNull(news_revision.publishedAt)))
				.returning({ id: news_revision.id });
			if (!revision) return null;

			await tx
				.update(news_article)
				.set({ publishedId: revision.id })
				.where(eq(news_article.id, article.id));
			return revision;
		});

		if (!published) return fail(409, { error: 'Save a draft before publishing' });
		redirect(303, resolve('/(app)/news/[slug]/edit', { slug: params.slug }));
	},
};

export const load: PageServerLoad = async ({ locals, params }) => {
	if (!isEditor(locals.user?.email ?? '') && !isAdmin(locals.user?.email ?? ''))
		redirect(303, '/news');

	const article = await db.query.news_article.findFirst({
		where: eq(news_article.slug, params.slug),
	});

	if (!article) redirect(303, '/news');

	const draft = await db.query.news_revision.findFirst({
		where: (revision) =>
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
