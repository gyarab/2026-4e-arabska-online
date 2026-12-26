<script lang="ts">
	import ArticleEditor from '$lib/components/ArticleEditor.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<ArticleEditor article={data.article} revision={data.revision} />
