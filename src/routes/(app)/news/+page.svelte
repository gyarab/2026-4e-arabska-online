<script lang="ts">
	import NewsArticle from '$lib/components/NewsArticle.svelte';
	import { m } from '$lib/paraglide/messages';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{m.news()}</title>
</svelte:head>

<!-- {#if user.role === 'editor'} -->
{#if true}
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

<div class="news">
	<NewsArticle />
</div>

<!-- <a href={resolve('')}>paraglide</a> -->
