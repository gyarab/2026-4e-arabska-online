<script lang="ts">
	import { dev } from '$app/env';
	import HoverIcon from '$lib/components/HoverIcon.svelte';
	import { fly } from 'svelte/transition';

	const deployTime = new Date(__BUILD_TIME__).toLocaleString().replaceAll('. ', '.');
</script>

<svelte:head>
	<title>dev - {dev}</title>
</svelte:head>

<div class="mx-auto w-full max-w-md font-mono">
	<h2 class="text-center text-2xl">
		<HoverIcon emoji="admin" />
		Admin page
	</h2>
	<hr class="my-4 opacity-20" />

	<div class="profile-card space-y-2 p-4 text-lg" in:fly|global={{ y: 100 }}>
		<div class="flex justify-between max-xs:flex-col">
			<p>Deployed at:</p>
			<p class="flex justify-end">{deployTime}</p>
		</div>
		<div class="flex justify-between max-xs:flex-col">
			<p class="group">
				<HoverIcon emoji="github" />
				Github:
			</p>
			<p class="flex justify-end hover:underline">
				<a target="_blank" href="https://github.com/gyarab/2026-4e-arabska-online">
					2026-4e-arabska-online
				</a>
			</p>
		</div>
	</div>
</div>

<style>
</style>
