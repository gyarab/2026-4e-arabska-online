<script lang="ts">
	import HoverIcon from '$lib/components/HoverIcon.svelte';
	import { m } from '$lib/paraglide/messages';
	import { mode, toggleMode } from 'mode-watcher';
	import type { PageProps } from './$types';
	import { fade } from 'svelte/transition';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{m.login()}</title>
</svelte:head>

<div
	class="flex min-h-dvh flex-col place-items-center gap-20 px-[6%] py-20 sm:flex-row lg:px-[10%]"
>
	<div
		class="flex w-full flex-col items-center sm:max-w-1/3"
		transition:fade={{ duration: 300 }}
	>
		<span
			class="brand-mark size-24 rounded-2xl text-4xl"
			style="font-family:'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif;"
		>
			GA
		</span>
		<button
			onclick={toggleMode}
			class="group size-16 px-1 max-sm:hidden"
			aria-label="Toggle dark mode"
		>
			<HoverIcon emoji={mode.current === 'dark' ? 'moon' : 'sun'} />
		</button>
	</div>

	<section
		class="card flex w-full flex-col gap-4 rounded-xl border border-slate-500 p-6 shadow-lg max-xs:px-4 sm:max-w-2/3"
	>
		<h1 class="text-center text-2xl font-medium tracking-tight">
			{m.welcome_to()} Arabská
		</h1>
		<h4 class="text-center leading-relaxed opacity-75">
			{m.login_intro()}
		</h4>

		{#if data.googleConfigured}
			<form method="POST" action="?/google">
				<button
					type="submit"
					class="btn-primary h-10 w-full cursor-pointer gap-2 rounded-md text-lg"
				>
					<HoverIcon emoji="google" size="text-lg" />
					{m.sign_in_with_google()}
				</button>
			</form>
		{:else}
			<p class="mb-4 text-center text-red-500">{m.loginNotConfigured()}</p>
		{/if}
	</section>
</div>
