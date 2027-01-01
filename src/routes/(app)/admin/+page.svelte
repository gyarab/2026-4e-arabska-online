<script lang="ts">
	import { dev } from '$app/env';
	import HoverIcon from '$lib/components/HoverIcon.svelte';
	import { fly } from 'svelte/transition';
	import type { PageProps } from './$types';

	const deployTime = new Date(__BUILD_TIME__).toLocaleString().replaceAll('. ', '.');

	let { data }: PageProps = $props();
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

		<hr />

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

		<hr />

		<div class="text-end">
			<p class="text-start">Server ram:</p>
			{#each Object.entries(data.memory) as [label, value] (label)}
				<p>{label}: {value} {data.memoryUnit}</p>
			{/each}
		</div>
	</div>
</div>

<style>
</style>
