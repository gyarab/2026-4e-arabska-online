<script lang="ts">
	import { dev } from '$app/env';
	import HoverIcon from '$lib/components/HoverIcon.svelte';

	const deployTime = new Date(__BUILD_TIME__).toLocaleString().replaceAll('. ', '.');
</script>

<svelte:head>
	<title>dev - {dev}</title>
</svelte:head>

<div class="profile-card mx-auto p-4 font-mono w-full xs:max-w-sm">
	<h2 class="text-center text-2xl">
		<HoverIcon emoji="admin" />
		Admin page
	</h2>

	<hr class="my-2 opacity-20" />

	<div class="">
		<p>Deployed at:</p>
		<p>&nbsp; {deployTime}</p>
	</div>
</div>
