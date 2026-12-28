import sanitizeHtml from 'sanitize-html';
import { newsVisibility, type NewsVisibility } from '$lib/server/db/news.schema';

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
