CREATE TYPE "public"."news_visibility" AS ENUM('private', 'school', 'public');--> statement-breakpoint
CREATE TABLE "news_article" (
	"id" uuid PRIMARY KEY DEFAULT uuidv7() NOT NULL,
	"author_id" text NOT NULL,
	"slug" text NOT NULL,
	"published_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "news_article_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "news_revision" (
	"id" uuid PRIMARY KEY DEFAULT uuidv7() NOT NULL,
	"author_id" text NOT NULL,
	"article_id" uuid NOT NULL,
	"title" text NOT NULL,
	"excerpt" text,
	"summary" text,
	"content" text NOT NULL,
	"tags" text[] DEFAULT '{}' NOT NULL,
	"visibility" "news_visibility" DEFAULT 'private' NOT NULL,
	"published_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "auth_user" ALTER COLUMN "role" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "news_article" ADD CONSTRAINT "news_article_author_id_auth_user_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."auth_user"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "news_article" ADD CONSTRAINT "news_article_published_id_news_revision_id_fk" FOREIGN KEY ("published_id") REFERENCES "public"."news_revision"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "news_revision" ADD CONSTRAINT "news_revision_author_id_auth_user_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."auth_user"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "news_revision" ADD CONSTRAINT "news_revision_article_id_news_article_id_fk" FOREIGN KEY ("article_id") REFERENCES "public"."news_article"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "news_revision_articleId_idx" ON "news_revision" USING btree ("article_id");--> statement-breakpoint
CREATE UNIQUE INDEX "news_revision_draft_per_article_idx" ON "news_revision" USING btree ("article_id") WHERE "news_revision"."published_at" IS NULL;