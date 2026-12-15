<script lang="ts">
	import { m } from '$lib/paraglide/messages';
	import type { NewsVisibility } from '$lib/server/db/news.schema';
	import type { PageProps } from './$types';

	let visibility = $state<NewsVisibility>('private');

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{m.createArticle()}</title>
</svelte:head>

<!-- {#if data.isEditor || data.isAdmin} -->
<!-- {/if} -->

<div class="mx-auto max-w-5xl">
	<header class="">
		<h1 class="text-2xl font-bold">Create news article</h1>
	</header>

	<form method="POST" action="?/save">
		<div>
			<label class="space-x-4">
				<span>Visibility</span>
				<select
					name="visibility"
					bind:value={visibility}
					class="rounded-lg border border-gray-400/60 p-1"
				>
					<option value="private">{m.private()}</option>
					<option value="school">{m.school()}</option>
					<option value="public">{m.public()}</option>
				</select>
			</label>
		</div>
	</form>
</div>
