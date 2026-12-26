<script lang="ts">
	import ArticleEditor from '$lib/components/ArticleEditor.svelte';
	import { m } from '$lib/paraglide/messages';
</script>

<svelte:head>
	<title>{m.createArticle()}</title>
</svelte:head>

<ArticleEditor article={null} revision={null} />
