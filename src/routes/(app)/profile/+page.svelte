<script lang="ts">
	import { m } from '$lib/paraglide/messages';
	import type { PageProps } from './$types';
	import HoverIcon from '$lib/components/HoverIcon.svelte';
	import { getInitials } from '$lib/helpers';

	let { data }: PageProps = $props();

	const user: User = $derived(data.user);
</script>

<svelte:head>
	<title>{m.profile()}</title>
</svelte:head>

<div class="flex w-full max-w-3xl flex-col gap-6">
	<header>
		<h1 class="text-2xl font-bold tracking-tight">My Profile</h1>
	</header>

	<section>
		<div class="px-4 pb-4">
			<div
				class="all-center flex size-20 rounded-full border-4 border-white bg-blue-100 text-2xl font-semibold text-blue-700"
			>
				{#if user.image}
					<img src={user.image} alt={user.name} />
				{:else}
					{getInitials(user.name)}
				{/if}
			</div>
		</div>
	</section>

	<section>
		<form method="POST" action="/logout">
			<button
				class="group flex items-center gap-2 px-1 text-red-600 hover:text-red-500"
				aria-label={m.log_out()}
			>
				Log out
				<HoverIcon emoji="logout-circle" />
			</button>
		</form>
	</section>
</div>
