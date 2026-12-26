<script lang="ts">
	import { resolve } from '$app/paths';
	import HoverIcon from '$lib/components/HoverIcon.svelte';
	import { m } from '$lib/paraglide/messages';
	import { fade, fly } from 'svelte/transition';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const links = [
		{ path: '/(app)/news', icon: 'newspaper', label: m.news(), call: m.news_call() },
		{ path: '/(app)/profile', icon: 'user', label: m.profile(), call: m.profile_call() },
	] as const;
</script>

<svelte:head>
	<title>{m.home()}</title>
</svelte:head>

<div class="max-w-5xl mx-auto">
	<div class="mb-4 px-2 text-2xl font-semibold">
		{data.user.role === 'staff' ? m.hello() : m.hi()}
		{data.user.name.split(' ', 1)}!
	</div>

	{#each links as link, i (link.label)}
		<section
			class="bg-1 mb-4 rounded-2xl border border-stone-400/20 p-4 shadow-xl sm:p-6"
			in:fade|global={{ duration: 200, delay: i * 100 }}
		>
			<div class="flex flex-col justify-between gap-2 tracking-wide xs:flex-row">
				{link.call}
				<a
					href={resolve(link.path)}
					aria-label={link.label}
					class="group flex items-center justify-end gap-3 px-2"
					in:fly|global={{ duration: 400, x: -100 }}
				>
					<HoverIcon emoji={link.icon} />
					<p class="min-w-12 text-center">{link.label}</p>
					<HoverIcon emoji="arrow-right-long" />
				</a>
			</div>
		</section>
	{/each}
</div>
