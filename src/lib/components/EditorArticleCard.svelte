<script lang="ts">
	import { resolve } from '$app/paths';
	import { handleShare } from '$lib/helpers';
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

	let copied = $state(false);

	async function onShare() {
		const url = `${window.location.origin}${resolve('/(app)/news/[slug]/edit', { slug: article.slug })}`;
		const wasCopied = await handleShare({ text: url, url, title: 'Share edit url' });
		if (wasCopied) {
			copied = true;
			setTimeout(() => (copied = false), 2000);
		}
	}
</script>

<article class="flex w-full flex-col gap-4 rounded-xl border border-gray-400 p-4">
	<div class="flex justify-between max-xs:flex-col">
		<h2 class="text-2xl font-semibold">{article.title ?? ''}</h2>
		<p class="flex justify-end font-mono">{article.slug}</p>
	</div>

	<p>{article.excerpt ?? article.summary ?? ''}</p>

	{#if article.publishedAt}
		<time>
			{article.publishedAt.toLocaleDateString()}
		</time>
	{/if}

	<div class="flex flex-row gap-2">
		<button onclick={onShare} class="btn-secondary rounded transition-colors">
			{copied ? `${m.copied()}!` : m.share()}
			<HoverIcon emoji="share-2" size="text-lg" />
		</button>

		<div class="grow"></div>
		<a
			href={resolve('/(app)/news/[slug]/edit', { slug: article.slug })}
			class="group px-2"
		>
			<HoverIcon emoji="edit-2" size="text-2xl" />
		</a>
	</div>
</article>
