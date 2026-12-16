<script lang="ts">
	import { page } from '$app/state';
	import HoverIcon from './HoverIcon.svelte';

	let { openNav = $bindable() }: { openNav?: boolean } = $props();
</script>

<header class="topbar {openNav ? 'navspace' : ''}">
	<div class="flex w-full flex-row items-center">
		<button
			onclick={() => (openNav = !openNav)}
			class="group cursor-pointer pr-4 transition-all xs:mr-6 xs:px-2 md:hidden"
			aria-label="Toggle navigation"
		>
			<HoverIcon emoji="menu" />
		</button>

		<span class="font-mono text-xl xs:text-2xl sm:tracking-wider">
			{page.data.topbarTitle ?? 'Gymnazium Arabská'}
		</span>

		<div class="grow"></div>
	</div>
</header>
