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
	class="all-center gradient flex min-h-dvh flex-col gap-[clamp(2rem,3vw,6rem)] px-[6%] py-20 sm:flex-col lg:px-[10%]"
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
		<h3
			class="all-center mt-4 h-12 text-center font-mono text-xl tracking-[0.2em] uppercase xs:text-2xl"
		>
			Gymnázium Arabská
		</h3>
	</div>

	<section
		class="card flex w-full flex-col gap-4 rounded-3xl border border-slate-500 bg-1 p-6 shadow-lg max-xs:px-4 md:max-w-2/3 lg:p-8"
	>
		<h1 class="text-center text-2xl font-medium tracking-tight sm:text-3xl">
			{m.welcome_to()} Arabská Online
		</h1>
		<h4 class="mb-2 text-center tracking-wider opacity-75 sm:text-lg">
			{m.login_intro()}
		</h4>

		{#if data.googleConfigured}
			<form method="POST" action="?/google">
				<button
					type="submit"
					class="btn-primary min-h-10 w-full cursor-pointer rounded-lg font-mono text-lg tracking-tighter"
				>
					<HoverIcon emoji="google" size="text-lg xs:p-1 md:text-xl" />
					<p class="inline">{m.sign_in_with_google()}</p>
				</button>
			</form>
		{:else}
			<p class="mb-4 text-center text-red-500">{m.loginNotConfigured()}</p>
		{/if}
	</section>

	<section class="space-x-6 text-blue-600/90 dark:text-blue-500">
		<HoverIcon emoji="chat-smile-3" size="text-2xl" />
		<HoverIcon emoji="team" size="text-2xl" />
		<HoverIcon emoji="newspaper" size="text-2xl" />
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
