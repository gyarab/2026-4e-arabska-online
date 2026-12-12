<script lang="ts">
	import { resolve } from '$app/paths';
	import HoverIcon from '$lib/components/HoverIcon.svelte';
	import { m } from '$lib/paraglide/messages';
	import { fade } from 'svelte/transition';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const links = [
		{ path: '/(app)/news', icon: 'newspaper', label: m.news(), call: m.news_call() },
		{ path: '/(app)/about', icon: 'user', label: m.profile(), call: m.profile_call() },
	] as const;
</script>

<svelte:head>
	<title>{m.home()}</title>
</svelte:head>

<div>
	<div class="mb-4 px-2 text-2xl font-semibold">
		Hi {data.user.name.split(' ', 1)}!
	</div>

	{#each links as link (link.label)}
		<section
			class="bg-main mb-4 rounded-2xl border border-stone-400/20 p-4 shadow-xl sm:p-6"
			in:fade={{ duration: 400, delay: 100 }}
		>
			<div class="flex flex-col justify-between gap-2 tracking-wide xs:flex-row">
				{link.call}
				<a
					href={resolve(link.path)}
					aria-label={link.label}
					class="group flex items-center justify-end gap-3 px-2"
				>
					<HoverIcon emoji={link.icon} />
					{link.label}
					<HoverIcon emoji="arrow-right-long" />
				</a>
			</div>
		</section>
	{/each}
</div>
