<script lang="ts">
	import HoverIcon from '$lib/components/HoverIcon.svelte';
	import { changeLocale, currentLocale } from '$lib/helpers';
	import { m } from '$lib/paraglide/messages';
	import { mode, toggleMode } from 'mode-watcher';
	import { fade } from 'svelte/transition';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{m.login()}</title>
</svelte:head>

<div
	class="flex min-h-dvh flex-col place-items-center gap-12 px-[6%] py-20 sm:flex-col lg:px-[10%]"
>
	<div
		class="flex w-full flex-col items-center md:max-w-2/3"
		transition:fade={{ duration: 300 }}
	>
		<span
			class="brand-mark size-24 rounded-3xl text-4xl"
			style="font-family:'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif;"
		>
			GA
		</span>
		<h3 class="font-mono text-xl text-center mt-4 all-center tracking-[0.2em] uppercase md:text-2xl h-12">
			Gymnázium Arabská
		</h3>
	</div>

	<section
		class="card flex w-full flex-col gap-4 rounded-3xl border border-slate-500 p-6 shadow-lg max-xs:px-4 md:max-w-2/3 lg:p-8"
	>
		<h1 class="text-center text-2xl font-medium tracking-tight lg:text-3xl">
			{m.welcome_to()} Arabská Online
		</h1>
		<h4 class="mb-2 text-center tracking-wider opacity-75">
			{m.login_intro()}
		</h4>

		{#if data.googleConfigured}
			<form method="POST" action="?/google">
				<button
					type="submit"
					class="btn-primary w-full cursor-pointer rounded-lg font-mono text-lg tracking-tighter"
				>
					<HoverIcon emoji="google" size="text-lg xs:p-1" />
					<p class="inline">{m.sign_in_with_google()}</p>
				</button>
			</form>
		{:else}
			<p class="mb-4 text-center text-red-500">{m.loginNotConfigured()}</p>
		{/if}
	</section>

	<button
		onclick={toggleMode}
		class="group border-arab fixed right-5 bottom-4 size-12 cursor-pointer rounded-xl bg-2 px-1"
		aria-label="Toggle dark mode"
	>
		<HoverIcon emoji={mode.current === 'dark' ? 'moon' : 'sun'} />
	</button>

	<button
		onclick={changeLocale}
		class="group border-arab fixed bottom-4 left-5 h-12 w-14
			cursor-pointer rounded-xl bg-2 text-lg font-medium uppercase"
		aria-label="Change language"
	>
		<HoverIcon emoji="global" />
		{currentLocale}
	</button>
</div>
