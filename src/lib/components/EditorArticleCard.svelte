<script lang="ts">
	import { resolve } from '$app/paths';
	import { m } from '$lib/paraglide/messages';
	import HoverIcon from './HoverIcon.svelte';

	let {
		article,
	}: {
		article: {
			slug: string;
			title: string | null;
			excerpt: string | null;
			summary: string | null;
			publishedAt: Date | null;
		};
	} = $props();
</script>

<article class="flex w-full flex-col gap-4 rounded-xl border border-gray-400 p-4">
	<h2 class="text-2xl font-bold">{article.title ?? ''}</h2>

	<p>{article.excerpt ?? article.summary ?? ''}</p>

	{#if article.publishedAt}
		<time>
			{article.publishedAt.toLocaleDateString()}
		</time>
	{/if}

	<div class="flex flex-row gap-2">
		<button class="btn-primary rounded transition-colors">
			{m.read_more()}
		</button>
		<button class="btn-secondary rounded transition-colors">
			{m.share()}
			<HoverIcon emoji="share-2" size="text-lg" />
		</button>

		<div class="grow"></div>
		<a
			href={resolve('/(app)/news/[slug]/edit', { slug: article.slug })}
			class="btn group px-2"
		>
			<HoverIcon emoji="edit-2" />
		</a>
	</div>
</article>
