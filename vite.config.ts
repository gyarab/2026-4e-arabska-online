import { paraglideVitePlugin } from '@inlang/paraglide-js';
import adapter from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { mdsvex } from 'mdsvex';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			alias: { $lib: 'src/lib' },
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true,
			},
			// See https://svelte.dev/docs/kit/adapters for more information about adapters.
			adapter: adapter(),
			// preprocess: [mdsvex({ extensions: ['.svx', '.md'] })],
			extensions: ['.svelte', '.svx', '.md'],
			csp: {
				mode: 'auto',
				directives: {
					'default-src': ['self'],
					'base-uri': ['self'],
					'object-src': ['none'],
					'frame-ancestors': ['none'],
					'form-action': ['self', 'https://accounts.google.com'],
					'script-src': ['self', 'unsafe-inline'],
					'script-src-attr': ['none'],
					'font-src': ['self'],
				},
			},
		}),
		paraglideVitePlugin({
			project: './project.inlang',
			outdir: './src/lib/paraglide',
			emitTsDeclarations: true,
		}),
	],
	define: {
		__BUILD_TIME__: JSON.stringify(new Date().toString()),
	},
	server: {
		allowedHosts: ['.share.zrok.io'],
	},
	build: {
		cssMinify: false,
	},
});
