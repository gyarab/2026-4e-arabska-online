<script lang="ts">
	import { loremIpsum } from '$lib/helpers';
	import { m } from '$lib/paraglide/messages';
</script>

<svelte:head>
	<title>{m.about()}</title>
</svelte:head>

<div class="">
	<div>
		<!-- <h2>{m.about()}</h2> -->
		<span>{loremIpsum}</span>
		<p>
			This is a platform for school news & communication between students.
		</p>
		<!-- <h2></h2> -->
	</div>
</div>
<!-- <a href={resolve('')}>paraglide</a> -->
