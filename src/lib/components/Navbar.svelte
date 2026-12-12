<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { getInitials } from '$lib/helpers';
	import { navbar } from '$lib/navbar.svelte';
	import { m } from '$lib/paraglide/messages';
	import { getLocale, locales, setLocale } from '$lib/paraglide/runtime';
	import { type User } from 'better-auth';
	import { mode, toggleMode } from 'mode-watcher';
	import { tick } from 'svelte';
	import { fade } from 'svelte/transition';
	import HoverIcon from './HoverIcon.svelte';

	let { user }: { user: User } = $props();
	let currentLocale = $state(getLocale());

	function changeLocale() {
		navbar.open = false;
		const current = locales.indexOf(currentLocale);
		const nextLocale = locales[(current + 1) % locales.length];
		setLocale(nextLocale);
		currentLocale = nextLocale;
	}

	function toggleTheme() {
		if (!document.startViewTransition) {
			toggleMode();
			return;
		}
		document.startViewTransition(async () => {
			toggleMode();
			await tick();
		});
	}

	const links = [
		{ path: '/(app)', icon: 'home-9', label: m.home() },
		{ path: '/(app)/news', icon: 'newspaper', label: m.news() },
		{ path: '/(app)/about', icon: 'information', label: m.about() },
		{ path: '/(app)/profile', icon: null, label: m.profile() },
	] as const;

	function isActive(path: (typeof links)[number]['path']) {
		return page.route.id === path;
	}
</script>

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
	class="navbar flex flex-col overflow-y-auto transition-transform duration-350 ease-out
	{navbar.open ? '' : 'max-md:-translate-x-80'}"
>
	<span
		class="flex w-full justify-center py-4 font-serif text-4xl"
		style="font-family:'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif;"
	>
		GA
	</span>

	<nav class="flex flex-col gap-2">
		{#each links as link (link.icon)}
			{#if link.icon}
				<a
					href={resolve(link.path)}
					class="group items-center rounded px-2 py-1
					{isActive(link.path) ? 'selected' : 'hover:bg-base-200 dark:hover:bg-base-800'}"
					onclick={() => {
						navbar.open = false;
					}}
					aria-current={isActive(link.path) ? 'page' : undefined}
				>
					<HoverIcon emoji={link.icon} size="text-lg" />
					<span class="px-1 font-mono text-lg">
						{link.label}
					</span>
				</a>
			{/if}
		{/each}
	</nav>

	<div class="grow"></div>
	<hr class="h-2 opacity-30" />

	<div class="flex flex-row items-center justify-between px-1">
		<button
			onclick={toggleTheme}
			class="group cursor-pointer px-1"
			aria-label="Toggle dark mode"
		>
			<HoverIcon emoji={mode.current === 'dark' ? 'moon' : 'sun'} />
		</button>

		<button
			onclick={changeLocale}
			class="group flex cursor-pointer flex-row gap-1 px-1 text-lg font-medium uppercase"
			aria-label="Change language"
		>
			<HoverIcon emoji="global" />
			{currentLocale}
		</button>
	</div>

	<div class="flex flex-row py-2">
		<a
			href={resolve('/(app)/profile')}
			onclick={() => (navbar.open = false)}
			rel="noopener noreferrer"
			class="group flex w-full flex-row items-center gap-2 rounded-2xl border font-mono
				{isActive('/(app)/profile') ? 'border-gray-400' : 'border-transparent'}"
		>
			<span class="avatar blue">{getInitials(user.name)}</span>
			<p class="leading-tight font-semibold tracking-wide">{user.name}</p>
		</a>
	</div>
</aside>
