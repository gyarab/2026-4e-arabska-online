<script lang="ts">
	import { resolve } from '$app/paths';
	import { m } from '$lib/paraglide/messages';
	import type { ArticleCard } from '$lib/types';
	import HoverIcon from './HoverIcon.svelte';

	let { article, isEditor }: { article: ArticleCard; isEditor: boolean } = $props();
</script>

<article class="flex w-full flex-col gap-4 rounded-xl border border-gray-400 p-4">
	<div class="flex justify-between">
		<h2 class="text-2xl font-semibold">{article.title ?? ''}</h2>
		{#if article.publishedAt}
			<time>{article.publishedAt.toLocaleDateString()}</time>
		{/if}
	</div>

	<p>{article.excerpt ?? article.summary ?? ''}</p>

	<div class="flex flex-row gap-2">
		<button class="btn-primary rounded transition-colors">
			{m.read_more()}
		</button>

		<button class="btn-secondary rounded transition-colors">
			{m.share()}
			<HoverIcon emoji="share-2" size="text-lg" />
		</button>

		{#if isEditor}
			<div class="grow"></div>
			// TODO set href
			<a
				href={resolve('/(app)/news/[slug]/edit', { slug: article.slug })}
				class="btn group px-2"
			>
				<HoverIcon emoji="edit" />
			</a>
		{/if}
	</div>
</article>
