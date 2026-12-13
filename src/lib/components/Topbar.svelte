<script lang="ts">
	import { page } from '$app/state';
	import { navbar } from '$lib/navbar.svelte';
	import HoverIcon from './HoverIcon.svelte';
</script>

<header class="topbar {navbar.open ? 'navspace' : ''}">
	<div class="flex w-full flex-row items-center">
		<button
			onclick={() => {
				navbar.open = !navbar.open;
			}}
			class="group mr-4 cursor-pointer transition-all xs:mr-6 xs:px-2 md:hidden"
			aria-label="Toggle navigation"
		>
			<HoverIcon emoji="menu" />
		</button>

		<span class="font-mono text-xl xs:text-2xl sm:tracking-wider">
			<!-- {page.data.topbarTitle ?? 'Gymnazium Arabska'} -->
			Gymnázium Arabská
		</span>

		<div class="grow"></div>
	</div>
</header>
