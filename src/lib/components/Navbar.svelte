<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { getInitials } from '$lib/helpers';
	import { navbar } from '$lib/navbar.svelte';
	import { m } from '$lib/paraglide/messages';
	import { getLocale, locales, setLocale } from '$lib/paraglide/runtime';
	import { type User } from 'better-auth';
	import { mode, toggleMode } from 'mode-watcher';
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
	const links = [
		{ path: '/(app)', icon: 'home-9', label: m.home() },
		{ path: '/(app)/news', icon: 'newspaper', label: m.news() },
		{ path: '/(app)/about', icon: 'information', label: m.about() },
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
	class="navbar flex flex-col transition-transform duration-350 ease-out
	{navbar.open ? '' : 'max-md:-translate-x-80'}"
>
	<span
		class="flex w-full justify-center py-4 font-serif text-4xl"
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
				<HoverIcon emoji={link.icon} size="text-lg" />
				<span class="px-1 font-mono">
					{link.label}
				</span>
			</a>
		{/each}
	</nav>

	<div class="grow"></div>
	<hr class="h-2 opacity-40" />

	<div class="flex flex-row items-center justify-between">
		<button onclick={toggleMode} class="group px-1" aria-label="Toggle dark mode">
			<HoverIcon emoji={mode.current === 'dark' ? 'moon' : 'sun'} />
		</button>

		<button
			onclick={changeLocale}
			class="group flex flex-row gap-1 px-1 font-medium uppercase text-lg"
			aria-label="Change language"
		>
			<HoverIcon emoji="global" />
			{currentLocale}
		</button>

		<!-- <form method="POST" action="/logout">
			<button
				class="group flex px-1 text-red-600 hover:text-red-500"
				aria-label={m.log_out()}
			>
				<HoverIcon emoji="logout-circle" />
			</button>
		</form> -->
	</div>

	<div class="flex flex-row py-2">
		<a
			href={resolve('/(app)/profile')}
			target="_blank"
			rel="noopener noreferrer"
			class="group flex w-full flex-row items-center gap-2 font-mono"
		>
			<span class="avatar blue">{getInitials(user.name)}</span>
			<p class="font-bold">{user.name}</p>
		</a>
	</div>
</aside>
