<script lang="ts">
	import { m } from '$lib/paraglide/messages';
</script>

<svelte:head>
	<title>{m.info()}</title>
</svelte:head>

<div class="mx-auto max-w-3xl space-y-8">
	<section class="space-y-4 rounded-2xl bg-2 p-4 shadow-sm">
		<h1 class="font-display text-3xl font-semibold">O projektu</h1>
		<!-- <span>{loremIpsum}</span> -->
		<p class="font-mono leading-relaxed opacity-85 max-xs:tracking-tight">
			Arabská Online je studentský portál vytvořený pro Gymnázium Arabská. Jeho cílem je
			spojit na jednom místě užitečné informace a komunikaci, které studentům usnadní
			každodenní školní život.
		</p>
	</section>
</div>
