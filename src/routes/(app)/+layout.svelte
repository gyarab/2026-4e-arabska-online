<script lang="ts">
	import { page } from '$app/state';
	import favicon from '$lib/assets/favicon.png';
	import Navbar from '$lib/components/Navbar.svelte';
	import Topbar from '$lib/components/Topbar.svelte';
	import { ModeWatcher } from 'mode-watcher';
	import 'remixicon/fonts/remixicon.css';
	import { fade } from 'svelte/transition';
	import '/src/routes/layout.css';

	let { children, data } = $props();
	let navbarOpen = $state(false);
	let hideNavbar = $derived(page.data.hideNavbar === true);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{#if !hideNavbar}
	<Navbar user={data.user} showAdmin={data.isAdmin} bind:openNav={navbarOpen} />
{/if}
<Topbar bind:openNav={navbarOpen} />

<ModeWatcher disableTransitions={false} />

<div class="px-4 {!page.data.hideNavbar ? 'workspace' : ''}">
	{#key page.url.pathname}
		<div in:fade={{ duration: 200 }}>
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
