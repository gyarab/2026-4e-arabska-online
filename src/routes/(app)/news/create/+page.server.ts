import { resolve } from '$app/paths';
import { isAdmin, isEditor } from '$lib/access';
import { db } from '$lib/server/db';
import { news_article, news_revision } from '$lib/server/db/news.schema';
import { parseNewsForm } from '$lib/server/news';
import { fail, redirect } from '@sveltejs/kit';
import type { Actions } from './$types';

export const actions: Actions = {
	save: async ({ request, locals }) => {
		if (!locals.user) return fail(401);
		if (!isEditor(locals.user.email) && !isAdmin(locals.user.email)) return fail(401);

		const parsed = parseNewsForm(await request.formData());
		if (!parsed.ok) return fail(400, { error: parsed.error });

		const { title, slug, visibility, content } = parsed;
		console.debug('test save create');
		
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

		redirect(303, resolve('/(app)/news/[slug]/edit', { slug: createdSlug }));
	},
};
