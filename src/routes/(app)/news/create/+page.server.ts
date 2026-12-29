import { resolve } from '$app/paths';
import { db } from '$lib/server/db';
import {
	news_article,
	news_revision,
	type NewsVisibility,
} from '$lib/server/db/news.schema';
import { cleanHtml, isVisibility } from '$lib/server/news';
import { fail, redirect } from '@sveltejs/kit';
import type { Actions } from './$types';

export const actions: Actions = {
	save: async ({ request, locals }) => {
		if (!locals.user) return fail(401);

		const form = await request.formData();
		const title = String(form.get('title') ?? '').trim();
		const slug = String(form.get('slug') ?? '').trim();

		console.debug('test save create');
		if (!title || !slug) return fail(400, { error: 'Title & slug required' });

		const rawVis = String(form.get('visibility') ?? 'private');
		const rawContent = String(form.get('content') ?? '').trim();
		const visibility: NewsVisibility = isVisibility(rawVis) ? rawVis : 'private';
		const content = cleanHtml(rawContent);

		const authorId = locals.user.id;
		let createdSlug: string = '';

		try {
			createdSlug = await db.transaction(async (tx) => {
				const [article] = await tx
					.insert(news_article)
					.values({ authorId, slug })
					.returning({ id: news_article.id, slug: news_article.slug });

				await tx.insert(news_revision).values({
					authorId,
					articleId: article.id,
					title,
					content,
					visibility,
				});

				return article.slug;
			});
		} catch (err) {
			console.debug(err);
			if (err! instanceof Error) throw err;
			// if (e instanceof Error && e.cause === '23505') throw e;
		}

		redirect(303, resolve(`/(app)/news/[slug]/edit`, { slug: createdSlug }));
	},
};
