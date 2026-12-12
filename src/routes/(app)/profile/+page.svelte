<script lang="ts">
	import HoverIcon from '$lib/components/HoverIcon.svelte';
	import { getInitials } from '$lib/helpers';
	import { m } from '$lib/paraglide/messages';
	import type { User } from 'better-auth';
	import { fade } from 'svelte/transition';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const user: User = $derived(data.user);
</script>

<svelte:head>
	<title>{m.profile()}</title>
</svelte:head>

<div class="flex w-full max-w-3xl flex-col gap-6">
	<!--
	<header>
		<h1 class="text-2xl font-bold tracking-tight">My Profile</h1>
	</header>
	-->

	<section
		class="bg-main flex flex-row gap-4 rounded-2xl border border-stone-400/40 p-4 shadow-xl sm:p-6"
		in:fade={{ duration: 400, delay: 100 }}
	>
		<div
			class="all-center size-14 rounded-full border-4 border-white bg-blue-100/95 text-2xl font-semibold text-blue-700"
		>
			{#if user.image}
				<img src={user.image} alt={user.name} />
			{:else}
				{getInitials(user.name)}
			{/if}
		</div>
		<div class="tracking-wide">
			<h3 class="group cursor-pointer text-lg">
				<HoverIcon emoji="account-box" />
				{user.name}
			</h3>
			<a href="mailto:{user.email}" class="group opacity-80">
				<HoverIcon emoji="mail" />
				{user.email}
			</a>
		</div>
	</section>

	<section
		class="bg-main flex flex-col gap-4 rounded-2xl border border-stone-400/40 p-4 shadow-xl sm:px-6"
		in:fade={{ duration: 400, delay: 500 }}
	>
		<header class="">
			<HoverIcon emoji="gradution-cap"/>
			<h2 class="text-xl font-semibold">School information</h2>
		</header>

		<hr class="opacity-60"/>

		<div class="tracking-wide">
			<h3 class="group">
				<HoverIcon emoji="group" />
				Not assigned
			</h3>
			<p class="group opacity-80">
				<HoverIcon emoji="map-pin-time" />
				{user.createdAt}
			</p>
		</div>
	</section>

	<section class="absolute right-4 bottom-4">
		<form method="POST" action="/logout">
			<button
				class="group flex items-center gap-2 rounded-md border px-3 py-1 text-red-600 hover:text-red-500"
				aria-label={m.log_out()}
			>
				Log out
				<HoverIcon emoji="logout-circle" />
			</button>
		</form>
	</section>
</div>
