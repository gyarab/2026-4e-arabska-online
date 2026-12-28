<script lang="ts">
	import ArticleEditor from '$lib/components/ArticleEditor.svelte';
	import { s } from '$lib/strings';
</script>

<svelte:head>
	<title>{s.createArticle}</title>
</svelte:head>

<ArticleEditor article={null} revision={null} />
