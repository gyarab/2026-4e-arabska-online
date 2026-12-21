<script lang="ts">
	import { m } from '$lib/paraglide/messages';
	import { Editor } from '@tiptap/core';
	import StarterKit from '@tiptap/starter-kit';
	import { onMount } from 'svelte';

	let element = $state<HTMLDivElement>();
	let editor = $state.raw<Editor>();
	let html = $state('<p>Hello world!</p>');

	const levels = [1, 2, 3] as const;
	let level = $state(0);
	const validLink = (url: string) => /^https?:\/\//i.test(url) && URL.canParse(url);

	type Tool = [
		icon: string,
		label: string,
		run: () => void,
		pressed?: boolean,
		disabled?: boolean,
	];
	let tools = $state.raw<Tool[]>([]);

	function refresh(e: Editor) {
		level = e.getAttributes('heading').level ?? 0;
		const c = () => e.chain().focus();
		const active = (mark: string) => e.isActive(mark);

		tools = [
			[
				'arrow-go-back-line',
				m.undo(),
				() => c().undo().run(),
				undefined,
				!e.can().undo(),
			],
			[
				'arrow-go-forward-line',
				m.redo(),
				() => c().redo().run(),
				undefined,
				!e.can().redo(),
			],
			['bold', m.bold(), () => c().toggleBold().run(), active('bold')],
			['italic', m.italic(), () => c().toggleItalic().run(), active('italic')],
			[
				'underline',
				m.underline(),
				() => c().toggleUnderline().run(),
				active('underline'),
			],
			// ['list-unordered', m.list(), () => c.toggleBold().run(), active('underline')],
			[
				'double-quotes',
				m.quote(),
				() => c().toggleBlockquote().run(),
				active('blockquote'),
			],
		];
	}

	onMount(() => {
		const instance = new Editor({
			element: element,
			content: html,
			injectCSS: false,
			extensions: [
				StarterKit.configure({
					heading: { levels: [1, 2, 3] },
					trailingNode: false,
					link: { openOnClick: false, defaultProtocol: 'https', isAllowedUri: validLink },
				}),
			],
			editorProps: {
				attributes: {
					role: 'textbox',
					class: 'prose dark:prose-invert min-h-60 whitespace-pre-wrap ',
				},
			},
			onTransaction: ({ editor }) => refresh(editor),
			onUpdate: ({ editor }) => {
				html = editor.isEmpty ? '' : editor.getHTML();
			},
		});
		editor = instance;
		refresh(instance);
		return () => instance.destroy();
	});
</script>

<input type="hidden" name="content" value={html} />

<div class="rounded-lg border border-slate-400 bg-white dark:bg-neutral-900">
	<div
		class="flex flex-wrap items-center gap-1 rounded-t-xl border-b border-slate-400 bg-slate-50 p-2 text-slate-700 dark:bg-neutral-800 dark:text-slate-200"
		role="group"
		aria-label={m.formatting()}
	>
		<select
			name="heading-style"
			class="mx-1 rounded-md bg-transparent p-1 text-sm font-medium"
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

	<div class="editor p-2" bind:this={element}></div>
</div>
