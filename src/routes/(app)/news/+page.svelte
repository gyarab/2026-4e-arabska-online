<script lang="ts">
	import NewsArticle from '$lib/components/NewsArticle.svelte';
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

			<span>
				{m.school_news()}
			</span>
			<!-- <h2></h2> -->
		</div>
	</div>

	<div class="h-4"></div>
{/if}

<div class="news all-center">
	{#each data.articles as article (article.slug)}
		<NewsArticle {article} isEditor={data.isEditor} />
	{:else}
		<p class="max-w-lg border-slate-400/50 border w-full rounded-xl p-4 text-center">No published news yet.</p>
	{/each}
</div>
