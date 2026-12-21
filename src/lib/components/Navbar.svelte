<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { changeLocale, currentLocale, getInitials } from '$lib/helpers';
	import { m } from '$lib/paraglide/messages';
	import type { AuthUser } from '$lib/types';
	import { mode, toggleMode } from 'mode-watcher';
	import { tick } from 'svelte';
	import { fade } from 'svelte/transition';
	import HoverIcon from './HoverIcon.svelte';

	let {
		user,
		showAdmin,
		openNav = $bindable(),
	}: {
		user: AuthUser;
		showAdmin: boolean;
		openNav: boolean;
	} = $props();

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
		{ path: '/(app)/about', icon: 'information', label: m.info() },
		{ path: '/(app)/profile', icon: null, label: m.profile() },
	] as const;

	function isActive(path: (typeof links)[number]['path']) {
		return page.route.id === path;
	}
</script>

{#if openNav}
	<button
		transition:fade={{ duration: 100 }}
		onclick={() => (openNav = false)}
		class="fixed inset-0 z-80 bg-black/40"
		aria-label="Close navigation"
	></button>
{/if}

<aside
	class="navbar overflow-y-auto transition-transform duration-350 ease-out
	{openNav ? '' : 'max-md:-translate-x-80'} {page.data.hideNavbar? 'hidden': 'flex flex-col'}"
	data-sveltekit-replacestate={page.route.id !== '/(app)' ? '' : undefined}
>
	<span
		class="flex w-full justify-center py-4 font-serif text-4xl tracking-wider"
		style="font-family:'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif;"
	>
		GA
	</span>

	<nav class="flex flex-col gap-1">
		{#each links as link (link.icon)}
			{#if link.icon}
				<a
					href={resolve(link.path)}
					onclick={() => (openNav = false)}
					class="items-center rounded-lg px-2 py-1.5 hover:bg-slate-400/20
						{isActive(link.path) ? 'selected' : 'hover:bg-base-200 dark:hover:bg-base-800'}"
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
	<hr class="my-1 opacity-30" />

	<div class="flex flex-row items-center justify-between px-1">
		<button
			onclick={toggleTheme}
			class="group cursor-pointer px-1"
			aria-label="Toggle dark mode"
		>
			<HoverIcon emoji={mode.current === 'dark' ? 'moon' : 'sun'} />
		</button>

		{#if showAdmin}
			<button
				class="group cursor-pointer px-1"
				onclick={() => {
					openNav = false;
					goto(resolve('/(app)/admin'));
				}}
			>
				<HoverIcon emoji="admin" />
			</button>
		{/if}

		<button
			onclick={() => {
				openNav = false;
				changeLocale();
			}}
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
			onclick={() => (openNav = false)}
			rel="noopener noreferrer"
			class="group flex w-full flex-row items-center gap-2 rounded-2xl border font-mono
				{isActive('/(app)/profile') ? 'border-gray-400' : 'border-transparent'}"
		>
			<span class="avatar bg-(--accent-surface) text-(--accent-color)">
				{getInitials(user.name)}
			</span>
			<p class="leading-tight font-semibold tracking-wide">
				{user.name}
			</p>
		</a>
	</div>
</aside>
