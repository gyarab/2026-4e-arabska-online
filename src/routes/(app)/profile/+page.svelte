<script lang="ts">
	import HoverIcon from '$lib/components/HoverIcon.svelte';
	import { getInitials } from '$lib/helpers';
	import { m } from '$lib/paraglide/messages';
	import type { AuthUser } from '$lib/types';
	import { fade } from 'svelte/transition';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const user: AuthUser = $derived(data.user);
</script>

<svelte:head>
	<title>{m.profile()}</title>
</svelte:head>

<div class="mx-auto flex w-full max-w-3xl flex-col gap-6 py-2">
	<!--
	<header>
		<h1 class="text-2xl font-bold tracking-tight">My Profile</h1>
	</header>
	-->

	<section
		class="bg-main profile-card flex flex-col p-4 xs:flex-row xs:gap-4 sm:p-6"
		in:fade|global={{ duration: 300 }}
	>
		{#if user.image}
			<img src={user.image} alt={user.name} />
		{:else}
			<div
				class="all-center size-14 rounded-full border-4 border-white bg-blue-100/95
				text-2xl font-semibold text-blue-700 max-xs:ms-auto max-xs:-mb-2"
			>
				{getInitials(user.name)}
			</div>
		{/if}
		
		<div class="login-btn tracking-wide xs:tracking-wider">
			<h3 class="group overflow-narrow cursor-pointer text-lg">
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
		class="bg-main profile-card flex flex-col p-4 sm:px-6"
		in:fade|global={{ duration: 500 }}
	>
		<header>
			<HoverIcon emoji="gradution-cap" />
			<h2 class="text-xl font-semibold">School information</h2>
		</header>

		<hr class="my-4 opacity-60" />

		<div class="tracking-wider">
			<h3 class="group">
				<HoverIcon emoji="group" />
				{m.not_assigned()}
			</h3>
			<p class="group opacity-80">
				<HoverIcon emoji="map-pin-time" />
				{user.createdAt.toLocaleString()}
			</p>
		</div>
	</section>

	<section class="fixed right-4 bottom-4">
		<form method="POST" action="/logout">
			<button
				class="group flex items-center gap-2 rounded-lg border
					bg-1 px-3 py-1 text-red-600 backdrop-blur-xs hover:text-red-500"
				aria-label={m.log_out()}
			>
				Log out
				<HoverIcon emoji="logout-circle" />
			</button>
		</form>
	</section>
</div>
