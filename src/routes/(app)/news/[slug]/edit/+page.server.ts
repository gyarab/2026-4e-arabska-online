import { resolve } from '$app/paths';
import { isAdmin, isEditor } from '$lib/access';
import { db } from '$lib/server/db';
import {
	news_article,
	news_revision,
	type NewsVisibility,
} from '$lib/server/db/news.schema';
import { cleanHtml, isVisibility } from '$lib/server/news';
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

		const form = await request.formData();
		const title = String(form.get('title') ?? '').trim();
		const slug = String(form.get('slug') ?? '').trim();

		console.debug('test save edit');
		if (!title || !slug) return fail(400, { error: 'Title & slug required' });

		const rawVis = String(form.get('visibility') ?? 'private');
		const rawContent = String(form.get('content') ?? '').trim();
		if (!isVisibility(rawVis)) return fail(400, { error: 'Invalid visibility' });
		const visibility: NewsVisibility = rawVis;
		const content = cleanHtml(rawContent);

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
