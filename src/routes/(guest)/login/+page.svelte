<script lang="ts">
	import HoverIcon from '$lib/components/HoverIcon.svelte';
	import { m } from '$lib/paraglide/messages';
	import { mode, toggleMode } from 'mode-watcher';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{m.login()}</title>
</svelte:head>

<div
	class="relative grid min-h-dvh grid-cols-2 items-center gap-[8%] px-[6%] py-20 lg:px-[10%]"
>
	<div class="w-full max-w-100 md:max-w-120">
		<span
			class="brand-mark size-16 rounded-2xl"
			style="font-family:'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif;"
		>
			GA
		</span>
		<button onclick={toggleMode} class="group px-1 size-16" aria-label="Toggle dark mode">
			<HoverIcon emoji={mode.current === 'dark' ? 'moon' : 'sun'} />
		</button>
	</div>
</div>
