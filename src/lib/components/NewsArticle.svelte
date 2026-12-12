<script lang="ts">
	import { loremIpsum } from '$lib/helpers';
	import { m } from '$lib/paraglide/messages';
	import HoverIcon from './HoverIcon.svelte';
</script>

<div class="flex w-full flex-col gap-4 rounded-xl border border-gray-400 p-4">
	<h2 class="text-2xl font-bold">{m.news_title()}</h2>
	<p>{loremIpsum}</p>

	<div class="flex flex-row gap-2">
		<button class="btn-primary rounded transition-colors">
			{m.read_more()}
		</button>
		<button class="btn-secondary rounded transition-colors">
			{m.share()}
			<HoverIcon emoji="share-2" size="text-lg" />
		</button>

		{#if true}
			<div class="grow"></div>
			<button class="btn group px-2 text-red-500">
				<HoverIcon emoji="delete-bin" />
			</button>
		{/if}
	</div>
</div>
