<script lang="ts">
	import ArticleEditor from '$lib/components/ArticleEditor.svelte';
	import HoverIcon from '$lib/components/HoverIcon.svelte';
	import { m } from '$lib/paraglide/messages';
	import type { NewsVisibility } from '$lib/server/db/news.schema';

	let visibility = $state<NewsVisibility>('private');
</script>

<svelte:head>
	<title>{m.createArticle()}</title>
</svelte:head>

<div class="mx-auto max-w-5xl space-y-4">
	<ArticleEditor revision={null} />

	<form method="POST" action="?/save">
		<div>
			<label class="rounded-lg border border-gray-400/60 p-1">
				<span><HoverIcon emoji="share-2" /></span>
				<select name="visibility" bind:value={visibility}>
					<option value="private">{m.private()}</option>
					<option value="school">{m.school()}</option>
					<option value="public">{m.public()}</option>
				</select>
			</label>
		</div>
	</form>
</div>
