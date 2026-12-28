<script lang="ts">
	import { dev } from '$app/env';
	import HoverIcon from '$lib/components/HoverIcon.svelte';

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

	<div class="profile-card p-4 text-lg">
		<div class="flex min-h-8 flex-col justify-between xs:flex-row">
			<p>Deployed at:</p>
			<p class="flex justify-end">{deployTime}</p>
		</div>
		<div class="flex min-h-8 flex-col justify-between xs:flex-row">
			<p>
				<HoverIcon emoji="github" />
				&nbsp; Github:
			</p>
			<p class="flex justify-end">
				<a target="_blank" href="https://github.com/gyarab/2026-4e-arabska-online">
					2026-4e-arabska-online
				</a>
			</p>
		</div>
	</div>
</div>

<style>
</style>
