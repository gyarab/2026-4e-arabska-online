import { newsVisibility, type NewsVisibility } from '$lib/server/db/news.schema';
import sanitizeHtml from 'sanitize-html';

export function cleanHtml(html: string) {
	return sanitizeHtml(html, {
		allowedTags: [
			'p',
			'h2',
			'h3',
			'strong',
			'em',
			'u',
			'ul',
			'ol',
			'li',
			'blockquote',
			'a',
		],
		allowedAttributes: { a: ['href', 'target', 'rel'] },
		allowedSchemes: ['https'],
	});
}

export const isVisibility = (v: unknown): v is NewsVisibility =>
	newsVisibility.enumValues.includes(v as NewsVisibility);

type ParsedNewsForm =
	| {
			ok: true;
			title: string;
			slug: string;
			visibility: NewsVisibility;
			content: string;
	  }
	| { ok: false; error: string };

export function parseNewsForm(form: FormData): ParsedNewsForm {
	const title = String(form.get('title') ?? '').trim();
	const slug = String(form.get('slug') ?? '').trim();
	if (!title || !slug) return { ok: false, error: 'Title & slug required' };

	const visibility = form.get('visibility') ?? 'private';
	if (!isVisibility(visibility)) return { ok: false, error: 'Invalid visibility' };

	const rawContent = String(form.get('content') ?? '').trim();
	const content = cleanHtml(rawContent).trim();
	const text = sanitizeHtml(content, {
		allowedTags: [],
		allowedAttributes: {},
	});
	if (!text) return { ok: false, error: 'Content required' };

	return {
		ok: true,
		title,
		slug,
		visibility,
		content,
	};
}
