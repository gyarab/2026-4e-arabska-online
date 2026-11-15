<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { m } from '$lib/paraglide/messages';
	import HoverEmoji from './HoverEmoji.svelte';

	import { ModeWatcher, mode, toggleMode } from 'mode-watcher';

	const links = [
		{ path: '/', icon: 'home-9', label: m.home() },
		{ path: '/news', icon: 'newspaper', label: m.news() },
		{ path: '/about', icon: 'information', label: m.about() }
	] as const;

	function isActive(path: (typeof links)[number]['path']) {
		return page.url.pathname === path;
	}
</script>

<ModeWatcher disableTransitions={false} />

<div>
	<aside class="navbar hidden lg:flex lg:flex-col">
		<nav class="flex flex-row gap-2 lg:flex-col">
			{#each links as link (link.path)}
				<a
					href={resolve(link.path)}
					class="group items-center rounded px-2 py-1
					{isActive(link.path)
						? 'selected'
						: 'hover:bg-base-200 dark:hover:bg-base-800'}"
					aria-current={isActive(link.path) ? 'page' : undefined}
				>
					<HoverEmoji emoji={link.icon} size="text-lg" />
					<span class="font-mono">
						{link.label}
					</span>
				</a>
			{/each}
		</nav>

		<div class="grow"></div>

		<button
			onclick={() => {
				const url = new URL(page.url);
				window.location.href = url.toString();
			}}
			class="hidden"
		>
			<HoverEmoji emoji="global" />
		</button>

		<button onclick={toggleMode}>
			<HoverEmoji emoji={mode.current === 'dark' ? 'moon' : 'sun'} />
		</button>
	</aside>

</div>
