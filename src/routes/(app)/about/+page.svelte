<script lang="ts">
	import { m } from '$lib/paraglide/messages';
</script>

<svelte:head>
	<title>{m.about()}</title>
</svelte:head>

<div class="mx-auto max-w-3xl space-y-8">
	<section class="space-y-4 bg-2 p-4 rounded-2xl">
		<h1 class="text-3xl font-semibold font-display">O projektu</h1>
		<!-- <span>{loremIpsum}</span> -->
		<p class="leading-relaxed opacity-90 font-mono">
			Arabská Online je studentský portál vytvořený pro Gymnázium Arabská. Jeho cílem je
			spojit na jednom místě užitečné informace a komunikaci, které studentům usnadní
			každodenní školní život.
		</p>
	</section>
</div>
