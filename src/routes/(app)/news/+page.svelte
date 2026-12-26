<script lang="ts">
	import { resolve } from '$app/paths';
	import HoverIcon from '$lib/components/HoverIcon.svelte';
	import ArticleCard from '$lib/components/ArticleCard.svelte';
	import { m } from '$lib/paraglide/messages';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{m.news()}</title>
</svelte:head>

{#if data.isEditor || data.isAdmin}
	<div class="news my-2 flex flex-col items-end justify-between">
		<div class="flex w-full flex-row gap-1">
			<h2>Editor</h2>

			<div class="grow"></div>

			<a
				href={resolve('/(app)/news/create')}
				class="all-center gap-1 rounded-lg border px-2 py-1"
			>
				{m.createArticle()}
				<HoverIcon emoji="add" />
			</a>
		</div>
	</div>

	<div class="h-4"></div>
{/if}

<div class="news all-center">
	{#each data.articles as article (article.slug)}
		<ArticleCard {article} isEditor={data.isEditor} />
	{:else}
		<p class="w-full max-w-xl rounded-xl border border-slate-400/50 p-4 text-center bg-1">
			No published news yet.
		</p>
	{/each}
</div>
