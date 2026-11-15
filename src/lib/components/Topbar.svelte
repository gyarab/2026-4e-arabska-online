<script lang="ts">
	import { page } from '$app/state';
	import { m } from '$lib/paraglide/messages';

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

<header class="topbar">
	<div class="">
		<span class="font-mono text-lg">{showText()}</span>

		<button> </button>
	</div>
</header>
