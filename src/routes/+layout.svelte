<script lang="ts">
	import favicon from '$lib/assets/favicon.png';
	import Navbar from '$lib/components/Navbar.svelte';
	import 'remixicon/fonts/remixicon.css';
	import { fade } from 'svelte/transition';
	import './layout.css';
	import { page } from '$app/state';
	import Topbar from '$lib/components/Topbar.svelte';
	import { m } from '$lib/paraglide/messages';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>{m.home()}</title>
</svelte:head>

<Navbar />
<Topbar />

<div class="workspace">
	{#key page.url.pathname}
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
