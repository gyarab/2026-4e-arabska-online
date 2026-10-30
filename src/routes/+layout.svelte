<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
	import Navbar from '$lib/components/Navbar.svelte';
	import 'remixicon/fonts/remixicon.css';
	import { fade } from 'svelte/transition';
	import './layout.css';
	import { page } from '$app/stores';

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div class="lg:flex">
	<Navbar />

	{#key $page.url.pathname}
	<div in:fade={{ duration: 100 }}>
		{@render children()}
	</div>
	{/key}
</div>

<!--
<div style="display:none">
	{#each locales as locale (locale)}
		<a href={resolve(localizeHref(page.url.pathname, { locale }) as Pathname)}>{locale}</a>
	{/each}
</div>
-->
