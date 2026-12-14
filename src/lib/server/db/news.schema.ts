import { sql } from 'drizzle-orm';
import {
	index,
	pgEnum,
	pgTable,
	text,
	timestamp,
	uniqueIndex,
	uuid,
	type AnyPgColumn,
} from 'drizzle-orm/pg-core';
import { auth_user } from './auth.schema';

export const newsVisibility = pgEnum('news_visibility', ['private', 'school', 'public']);

export const news_article = pgTable('news_article', {
	id: uuid('id')
		.primaryKey()
		.default(sql`uuidv7()`),
	authorId: text('author_id')
		.notNull()
		.references(() => auth_user.id, { onDelete: 'restrict' }),

	slug: text('slug').notNull().unique(),
	publishedId: uuid('published_id').references((): AnyPgColumn => news_revision.id, {
		onDelete: 'set null',
	}),

	createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
	updatedAt: timestamp('updated_at', { withTimezone: true })
		.defaultNow()
		.$onUpdate(() => new Date())
		.notNull(),
});

export const news_revision = pgTable(
	'news_revision',
	{
		id: uuid('id')
			.primaryKey()
			.default(sql`uuidv7()`),
		authorId: text('author_id')
			.notNull()
			.references(() => auth_user.id, { onDelete: 'restrict' }),
		articleId: uuid('article_id')
			.notNull()
			.references(() => news_article.id, { onDelete: 'cascade' }),

		title: text('title').notNull(),
		excerpt: text('excerpt'),
		summary: text('summary'),
		content: text('content').notNull(),
		tags: text('tags').array().notNull().default([]),

		visibility: newsVisibility('visibility').notNull().default('private'),
		publishedAt: timestamp('published_at', { withTimezone: true }),

		createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
		updatedAt: timestamp('updated_at', { withTimezone: true })
			.defaultNow()
			.$onUpdate(() => new Date())
			.notNull(),
	},
	(table) => [
		index('news_revision_articleId_idx').on(table.articleId),
		uniqueIndex('news_revision_draft_per_article_idx')
			.on(table.articleId)
			.where(sql`${table.publishedAt} IS NULL`),
	],
);

export type NewsArticle = typeof news_article.$inferSelect;
export type NewsRevision = typeof news_revision.$inferSelect;

export type NewNewsArticle = typeof news_article.$inferInsert;
export type NewNewsRevision = typeof news_revision.$inferInsert;

export type NewsVisibility = (typeof newsVisibility.enumValues)[number];
