<script lang="ts">
	import { dev } from '$app/env';

	const deployTime = new Date(__BUILD_TIME__).toLocaleString().replaceAll('. ', '.');
</script>

<svelte:head>
	<title>dev - {dev}</title>
</svelte:head>

<div class="profile-card mx-auto w-fit p-4 font-mono">
	<p>{deployTime}</p>
</div>
