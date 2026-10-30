<script lang="ts">
	import { resolve } from '$app/paths';
	import { m } from '$lib/paraglide/messages';
	import { ModeWatcher, mode, toggleMode } from 'mode-watcher';
	import HoverEmoji from './HoverEmoji.svelte';

	const links = [{ href: resolve('/news'), label: m.news() },
		{ href: resolve('/about'), label: m.about() }
	];
</script>

<ModeWatcher disableTransitions={false} />

<header class="navbar flex flex-row lg:flex-col lg:h-[calc(100dvh-2rem)]">
	<nav class="gap-2 flex flex-row lg:flex-col">
		{#each links as { href, label } (href)}
			<a {href} class="">
				{label}
			</a>
		{/each}
	</nav>

	<div class="grow"></div>

	<button onclick={toggleMode}>
		<HoverEmoji emoji={mode.current === 'dark' ? 'moon' : 'sun'} />
	</button>
</header>
