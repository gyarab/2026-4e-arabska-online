<script lang="ts">
	import { page } from '$app/state';
	import { navbar } from '$lib/navbar.svelte';
	import HoverEmoji from './HoverEmoji.svelte';
</script>

<header class="topbar {navbar.open ? 'navspace' : ''}">
	<div class="flex w-full flex-row items-center">
		<button
			onclick={() => {
				navbar.open = !navbar.open;
			}}
			class="group mr-4 items-center transition-all xs:mr-6 xs:px-2 lg:hidden"
			aria-label="Toggle navigation"
		>
			<HoverEmoji emoji="menu" />
		</button>

		<span class="font-mono text-xl xs:text-2xl">
			{page.data.topbarTitle ?? 'Gymnazium Arabska'}
		</span>

		<div class="grow"></div>
	</div>

</header>
