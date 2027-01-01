<script lang="ts">
	import { resolve } from '$app/paths';
	import ArticleCard from '$lib/components/ArticleCard.svelte';
	import EditorArticleCard from '$lib/components/EditorArticleCard.svelte';
	import HoverIcon from '$lib/components/HoverIcon.svelte';
	import { m } from '$lib/paraglide/messages';
	import { s } from '$lib/strings';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{m.news()}</title>
</svelte:head>

{#if data.isEditor || data.isAdmin}
	<div class="news my-2 flex flex-col items-end justify-between">
		<div class="flex w-full flex-row items-center gap-1">
			<h2 class="text-lg">For editors</h2>

			<div class="grow"></div>
			<a
				href={resolve('/(app)/news/create')}
				class="all-center gap-1 rounded-lg border px-2 py-1"
			>
				{s.createArticle}
				<HoverIcon emoji="add" />
			</a>
		</div>
	</div>

	<div class="my-4 grid gap-4 lg:grid-cols-2">
		{#each data.editorArticles as article (article.revisionId)}
			<EditorArticleCard {article} />
		{/each}
	</div>
	<hr class="my-6" />
{/if}

<div class="news all-center my-4 pb-4">
	{#each data.articles as article (article.slug)}
		<ArticleCard {article} isEditor={data.isEditor} />
	{:else}
		<p class="w-full max-w-xl rounded-xl border border-slate-400/50 bg-1 p-4 text-center">
			{m.no_published_articles()}.
		</p>
	{/each}
</div>
