<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { navbar } from '$lib/navbar.svelte';
	import { m } from '$lib/paraglide/messages';
	import { getLocale, locales, setLocale } from '$lib/paraglide/runtime';
	import { ModeWatcher, mode, toggleMode } from 'mode-watcher';
	import { onMount } from 'svelte';
	import { fade } from 'svelte/transition';
	import HoverEmoji from './HoverEmoji.svelte';

	const links = [
		{ path: '/', icon: 'home-9', label: m.home() },
		{ path: '/news', icon: 'newspaper', label: m.news() },
		{ path: '/about', icon: 'information', label: m.about() },
	] as const;

	function isActive(path: (typeof links)[number]['path']) {
		return page.url.pathname === path;
	}

	let currentLocale = $state(getLocale());

	function changeLocale() {
		navbar.open = false;
		const current = locales.indexOf(currentLocale);
		const nextLocale = locales[(current + 1) % locales.length];
		setLocale(nextLocale);
		currentLocale = nextLocale;
	}

	onMount(() => {
		// navbar.open = false;
	});
</script>

<ModeWatcher disableTransitions={false} />

{#if navbar.open}
	<button
		transition:fade={{ duration: 100 }}
		onclick={() => {
			navbar.open = false;
		}}
		class="fixed inset-0 z-80 bg-black/40"
		aria-label="Close navigation"
	></button>
{/if}

<aside
	class="navbar flex flex-col transition-transform duration-350 ease-out
	{navbar.open ? '' : 'max-lg:-translate-x-80'}"
>
	<span
		class="flex w-full justify-center py-4 font-serif text-3xl"
		style="font-family:'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif;"
	>
		GA
	</span>

	<nav class="flex flex-col gap-2">
		{#each links as link (link.path)}
			<a
				href={resolve(link.path)}
				class="group items-center rounded px-2 py-1
					{isActive(link.path) ? 'selected' : 'hover:bg-base-200 dark:hover:bg-base-800'}"
				onclick={() => {
					navbar.open = false;
				}}
				aria-current={isActive(link.path) ? 'page' : undefined}
			>
				<HoverEmoji emoji={link.icon} size="text-lg" />
				<span class="px-1 font-mono">
					{link.label}
				</span>
			</a>
		{/each}
	</nav>

	<div class="grow"></div>

	<div class="flex flex-row justify-between">
		<button
			onclick={changeLocale}
			class="group p-1.5 text-lg"
			aria-label="Change language"
		>
			<HoverEmoji emoji="global" />
			{currentLocale.toUpperCase()}
		</button>

		<button
			onclick={toggleMode}
			class="group px-3.5 text-lg"
			aria-label="Toggle dark mode"
		>
			<HoverEmoji emoji={mode.current === 'dark' ? 'moon' : 'sun'} />
		</button>
	</div>
</aside>
