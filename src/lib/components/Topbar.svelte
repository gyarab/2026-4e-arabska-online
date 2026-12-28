<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { toggleTheme } from '$lib/helpers';
	import { mode } from 'mode-watcher';
	import HoverIcon from './HoverIcon.svelte';

	let { openNav = $bindable() }: { openNav: boolean } = $props();
	let hideNav = $derived(page.data.hideNavbar === true);
</script>

<header class="topbar {hideNav ? '' : 'with-navbar'}">
	<div class="flex w-full flex-row items-center">
		<button
			onclick={() => {
				if (hideNav) goto(resolve('/(app)/news'));
				else openNav = !openNav;
			}}
			class="group cursor-pointer pe-4 transition-all xs:me-6 xs:px-2
				{hideNav ? '' : 'md:hidden'}"
			aria-label="Toggle navigation"
		>
			{#if hideNav}
				<HoverIcon emoji="arrow-go-back" />
			{:else}
				<HoverIcon emoji="menu" />
			{/if}
		</button>

		<span class="font-mono text-xl xs:text-2xl sm:tracking-wider xl:mx-auto">
			{page.data.topbarTitle ?? 'Gymnazium Arabská'}
		</span>

		{#if hideNav}
			<div class="grow"></div>
			<button onclick={toggleTheme} class="group cursor-pointer ps-4 xs:px-2">
				<HoverIcon emoji={mode.current === 'dark' ? 'moon' : 'sun'} />
			</button>
		{/if}
	</div>
</header>
