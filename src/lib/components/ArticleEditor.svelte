<script lang="ts">
	import { m } from '$lib/paraglide/messages';
	import type { NewsRevision } from '$lib/server/db/news.schema';
	import { Editor } from '@tiptap/core';
	import StarterKit from '@tiptap/starter-kit';
	import { onMount } from 'svelte';

	let { revision }: { revision: NewsRevision | null } = $props();

	let element = $state<HTMLDivElement>();
	let editor = $state.raw<Editor>();
	let content = $derived(revision?.content ?? '<p>Hello world!</p>');
	let title: HTMLTextAreaElement;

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
					link: { openOnClick: false, defaultProtocol: 'https', isAllowedUri: validLink },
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
			},
		});
		editor = instance;
		refresh(instance);
		return () => instance.destroy();
	});
</script>

<input type="hidden" name="content" value={content} />

<div class="rounded-lg border border-slate-400 bg-white dark:bg-gray-800/80">
	<div
		class="flex flex-wrap items-center gap-1 rounded-t-lg border-b border-slate-400 bg-slate-50 p-2 text-slate-700 dark:bg-neutral-800 dark:text-slate-200"
		role="group"
		aria-label={m.formatting()}
	>
		<select
			name="heading-style"
			class="mx-1 rounded-md bg-transparent p-1 text-sm font-medium min-w-24"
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
				class="size-8 cursor-pointer rounded-md hover:bg-slate-400/20 disabled:opacity-40 aria-pressed:bg-(--accent-surface)"
				title={label}
				aria-pressed={pressed}
				{disabled}
				onclick={run}
			>
				<i class="ri-{icon}"></i>
			</button>
		{/each}
	</div>

	<div class="paper mx-auto flex shrink-0 grow basis-auto flex-col">
		<textarea
			bind:this={title}
			aria-label={m.news()}
			value={revision?.title ?? ''}
			maxlength="150"
			required
			placeholder={m.title()}
			class="block w-full resize-none border-0 border-b-gray-400 py-4 outline-none"></textarea>

		<hr />

		<div class="editor p-2" bind:this={element}></div>
	</div>
</div>

<style>
	.paper {
		width: min(100% - 12cqw, 50rem);
		padding-block: clamp(2rem, 5cqw, 3rem);
	}
	.paper textarea {
		field-sizing: content;
		font: 800 clamp(2.5rem, 6cqw, 3.5rem) var(--font-serif);
	}
</style>
