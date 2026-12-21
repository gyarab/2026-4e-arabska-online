<script lang="ts">
	import { page } from '$app/state';
	import HoverIcon from './HoverIcon.svelte';

	let { openNav = $bindable() }: { openNav: boolean } = $props();
	let hide = $derived(page.data.hideNavbar === true);
</script>

<header class="topbar {hide ? '' : 'with-navbar'}">
	<div class="flex w-full flex-row items-center">
		<button
			onclick={() => {
				if (hide) window.history.back();
				openNav = !openNav;
			}}
			class="group cursor-pointer pr-4 transition-all xs:mr-6 xs:px-2
				{hide ? '' : 'md:hidden'}"
			aria-label="Toggle navigation"
		>
			{#if hide}
				<HoverIcon emoji="arrow-go-back" />
			{:else}
				<HoverIcon emoji="menu" />
			{/if}
		</button>

		<span class="font-mono text-xl xs:text-2xl sm:tracking-wider">
			{page.data.topbarTitle ?? 'Gymnazium Arabská'}
		</span>

		<div class="grow"></div>
	</div>
</header>
