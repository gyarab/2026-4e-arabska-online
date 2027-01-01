<script lang="ts">
	import { page } from '$app/state';
	import { m } from '$lib/paraglide/messages';
	import type { NewsArticle, NewsRevision } from '$lib/server/db/news.schema';
	import { Editor } from '@tiptap/core';
	import StarterKit from '@tiptap/starter-kit';
	import { onMount, untrack } from 'svelte';
	import { slide } from 'svelte/transition';
	import HoverIcon from './HoverIcon.svelte';

	let {
		article,
		revision,
	}: {
		article: NewsArticle | null;
		revision: NewsRevision | null;
	} = $props();

	let slug = $derived(article?.slug ?? '');
	const slugDate = new Date()
		.toLocaleDateString('en-CA', { year: '2-digit', month: '2-digit' })
		.replace('-', '');

	let element = $state<HTMLDivElement>();
	let editor = $state.raw<Editor>();
	let content = $derived(revision?.content ?? '<p>Hello world!</p>');

	const levels = [2, 3] as const;
	let level = $state(0);
	const validLink = (url: string) => /^https?:\/\//i.test(url) && URL.canParse(url);

	type Tool = [
		icon: string,
		label: string,
		run: () => void,
		pressed: boolean | null,
		disabled?: boolean,
	];
	let tools = $state.raw<Tool[]>([]);

	function refresh(e: Editor) {
		level = e.getAttributes('heading').level ?? 0;
		const c = () => e.chain().focus();
		const isOn = (mark: string) => e.isActive(mark);

		tools = [
			['arrow-go-back-line', m.undo(), () => c().undo().run(), null, !e.can().undo()],
			['arrow-go-forward-line', m.redo(), () => c().redo().run(), null, !e.can().redo()],
			['bold', m.bold(), () => c().toggleBold().run(), isOn('bold')],
			['italic', m.italic(), () => c().toggleItalic().run(), isOn('italic')],
			['underline', m.underline(), () => c().toggleUnderline().run(), isOn('underline')],
			[
				'list-unordered',
				'Bullet List',
				() => c().toggleBulletList().run(),
				isOn('bulletList'),
			],
			[
				'list-ordered',
				'Numbered list',
				() => c().toggleOrderedList().run(),
				isOn('orderedList'),
			],
			[
				'double-quotes-l',
				m.quote(),
				() => c().toggleBlockquote().run(),
				isOn('blockquote'),
			],
		];
	}

	onMount(() => {
		const instance = new Editor({
			element: element,
			content: content,
			injectCSS: false,
			extensions: [
				StarterKit.configure({
					trailingNode: false,
					link: { openOnClick: true, defaultProtocol: 'https', isAllowedUri: validLink },
				}),
			],
			editorProps: {
				attributes: {
					role: 'textbox',
					class: 'prose dark:prose-invert min-h-60 whitespace-pre-wrap outline-none',
				},
			},
			onTransaction: ({ editor }) => refresh(editor),
			onUpdate: ({ editor }) => {
				content = editor.isEmpty ? '' : editor.getHTML();
				unsavedChanges = editor.can().undo();
			},
		});
		editor = instance;
		refresh(instance);
		return () => instance.destroy();
	});

	let visibility = $state(untrack(() => revision?.visibility ?? 'private'));
	const noPublish = $derived(
		page.route.id !== '/(app)/news/[slug]/edit' || visibility === 'private',
	);
	let unsavedChanges = $state(false);
</script>

<form method="POST" action="?/save" class="flex flex-col gap-4 pb-6 md:flex-row">
	<div class="w-full rounded-lg border border-slate-400 bg-gray-50 dark:bg-gray-800/80">
		<menu
			class="flex flex-wrap items-center gap-1 rounded-t-lg border-b border-slate-400 bg-neutral-100 p-2
				text-slate-700 dark:bg-neutral-800 dark:text-slate-200"
			role="group"
			aria-label={m.formatting()}
		>
			<select
				name="heading-style"
				class="mx-1 min-w-24 cursor-pointer rounded-md bg-transparent p-1 text-sm font-medium"
				aria-label={m.style()}
				value={level}
				onchange={(e) => {
					const n = levels.find((n) => n === Number(e.currentTarget.value));
					const c = editor?.chain().focus();
					if (n) c?.setHeading({ level: n }).run();
					else c?.setParagraph().run();
				}}
			>
				<option value={0}>{m.paragraph()}</option>
				{#each levels as n (n)}
					<option value={n}>{m.heading()} {n}</option>
				{/each}
			</select>

			{#each tools as [icon, label, run, pressed, disabled] (icon)}
				<button
					type="button"
					class="size-8 cursor-pointer rounded-md hover:bg-slate-400/20
						disabled:opacity-40 aria-pressed:bg-(--accent-surface)"
					title={label}
					aria-pressed={pressed}
					{disabled}
					onclick={run}
				>
					<i class="ri-{icon}"></i>
				</button>
			{/each}
		</menu>

		<div class="paper mx-auto flex shrink-0 grow flex-col">
			<textarea
				name="title"
				aria-label={m.title()}
				value={revision?.title ?? ''}
				placeholder={m.title()}
				oninput={() => (unsavedChanges = true)}
				maxlength="120"
				required
				class="block w-full resize-none border-0 border-b-gray-400 py-4 outline-none"></textarea>

			<hr class="mt-0" />

			<input type="hidden" name="content" value={content} />
			<div class="editor p-2" bind:this={element}></div>
		</div>
	</div>

	<div
		class="flex min-w-64 shrink-0 flex-col rounded-lg border border-slate-400
			bg-gray-50 p-2 transition-all *:gap-2 dark:bg-gray-800/80"
		in:slide|global={{ axis: 'x' }}
	>
		<div class="grid sm:max-md:grid-cols-2">
			<label
				class="flex cursor-text flex-row gap-2 rounded-lg border border-gray-400/60 p-2"
			>
				<HoverIcon emoji="links" size="" />
				<em>Slug</em>
				<div class="grow"></div>
				<input
					type="text"
					name="slug"
					bind:value={slug}
					placeholder="test-noviny-{slugDate}"
					oninput={() => (unsavedChanges = true)}
					maxlength="40"
					class="rounded text-end font-mono outline-none"
					autocomplete="off"
					required
				/>
			</label>

			<label
				class="flex cursor-pointer items-center justify-between rounded-lg border border-gray-400/60 p-1.5"
			>
				<span>
					<HoverIcon emoji="share-2" />
					<em>Visibility</em>
				</span>

				<select
					name="visibility"
					class="font-mono"
					bind:value={visibility}
					onchange={() => (unsavedChanges = true)}
				>
					<option value="private">{m.private()}</option>
					<option value="school">{m.school()}</option>
					<option value="public">{m.public()}</option>
				</select>
			</label>
		</div>

		<div class="grow"></div>
		<hr class="my-2" />
		<div class="grid grid-cols-2">
			<button type="submit" class="btn-blue cursor-pointer rounded-lg">
				<HoverIcon emoji="git-repository-commits" size="" />
				{m.save()}
			</button>

			<button
				type="submit"
				formaction="?/publish"
				disabled={noPublish || unsavedChanges}
				aria-label="Save to publish"
				class="btn-blue rounded-lg enabled:cursor-pointer disabled:opacity-50 disabled:blur-3xs"
			>
				<HoverIcon emoji="upload-cloud-2" size="" />
				{m.publish()}
			</button>
		</div>
	</div>
</form>

<style>
	.paper {
		width: min(100% - 12cqw, 50rem);
		padding-block: clamp(1rem, 5cqw, 3rem);
	}
	.paper textarea {
		field-sizing: content;
		font: 800 clamp(2.5rem, 6cqw, 3.5rem) var(--font-serif);
	}
	select::picker(select) {
		position-area: block-end span-inline-start;
	}
</style>
