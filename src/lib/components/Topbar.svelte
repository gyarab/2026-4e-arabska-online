<script lang="ts">
	import { page } from '$app/state';
	import { m } from '$lib/paraglide/messages';
	import { navbar } from '$lib/navbar.svelte';
	import HoverEmoji from './HoverEmoji.svelte';

	function showText() {
		const url = page.url.pathname;
		switch (url) {
			case '/news':
				return m.newsTitle();
			case '/about':
				return m.about();
			default:
				return 'Gymnazium Arabska';
		}
	}
</script>

<header class="topbar {navbar.open ? 'navspace' : ''}">
	<div class="flex w-full flex-row items-center">
		<button
			onclick={() => {
				navbar.open = !navbar.open;
			}}
			class="group items-center p-2 mr-6 lg:hidden transition-all"
			aria-label="Toggle navigation"
		>
			<HoverEmoji emoji="menu" />
		</button>

		<span class="font-mono text-xl">{showText()}</span>

		<div class="grow"></div>

	</div>
</header>
