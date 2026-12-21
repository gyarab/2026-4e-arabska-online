<script lang="ts">
	import HoverIcon from '$lib/components/HoverIcon.svelte';
	import { changeLocale, currentLocale } from '$lib/helpers';
	import { m } from '$lib/paraglide/messages';
	import { mode, toggleMode } from 'mode-watcher';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{m.login()}</title>
</svelte:head>

<div
	class="all-center gradient flex min-h-dvh flex-col gap-[clamp(2rem,3vw,6rem)] px-[6%] py-20 sm:flex-col lg:px-[10%]"
>
	<section
		class="z-5 w-fit rounded-3xl border border-slate-500/50 bg-gray-100 p-6 shadow-lg md:max-w-3/5 lg:p-8 dark:bg-gray-800/60"
	>
		<div class="all-center flex w-full flex-col">
			<span class="ga-logo gradient">GA</span>
			<h3
				class="all-center font-display mb-6 h-12 text-center sm:text-lg font-medium tracking-widest uppercase opacity-60"
			>
				Gymnázium Arabská
			</h3>
		</div>

		<h1 class="text-center text-2xl font-medium xs:text-3xl">
			{m.welcome_to()} Arabská Online
		</h1>
		<h4 class="my-4 mb-6 sm:mb-8 text-center tracking-wider opacity-75 sm:text-lg">
			{m.login_intro()}
		</h4>

		{#if data.googleConfigured}
			<form method="POST" action="?/google">
				<button
					type="submit"
					class="btn-primary min-h-12 w-full cursor-pointer rounded-xl text-lg font-semibold tracking-wider"
				>
					<HoverIcon emoji="google" size="text-lg xs:p-1 md:text-xl" />
					<p class="inline">{m.sign_in_with_google()}</p>
				</button>
			</form>
		{:else}
			<p class="mb-4 text-center text-red-500">{m.loginNotConfigured()}</p>
		{/if}
	</section>

	<!-- <section class="bg-rot space-x-8 text-blue-400/30 dark:text-blue-500/30">
		<HoverIcon emoji="chat-smile-3" size="text-2xl" />
		<HoverIcon emoji="team" size="text-2xl" />
		<HoverIcon emoji="newspaper" size="text-2xl" />
	</section> -->

	<button
		onclick={toggleMode}
		class="group border-arab fixed right-5 bottom-4 z-20 size-12 cursor-pointer rounded-xl bg-2 px-1"
		aria-label="Toggle dark mode"
	>
		<HoverIcon emoji={mode.current === 'dark' ? 'moon' : 'sun'} />
	</button>

	<button
		onclick={changeLocale}
		class="group border-arab fixed bottom-4 left-5 z-20 h-12 w-14
			cursor-pointer rounded-xl bg-2 text-lg font-medium uppercase"
		aria-label="Change language"
	>
		<HoverIcon emoji="global" />
		{currentLocale}
	</button>
</div>
