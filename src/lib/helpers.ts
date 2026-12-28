import { getLocale, locales, setLocale } from '$lib/paraglide/runtime';
import { toggleMode } from 'mode-watcher';
import { tick } from 'svelte';

export const loremIpsum = `Lorem ipsum dolor sit amet, consectetur adipiscing elit.`;

export function getInitials(name: string) {
	return name
		.trim()
		.split(/\s+/, 2)
		.map((part) => part[0].toUpperCase())
		.join('');
}

export let currentLocale = getLocale();

export function changeLocale() {
	const current = locales.indexOf(currentLocale);
	const nextLocale = locales[(current + 1) % locales.length];
	setLocale(nextLocale);
	currentLocale = nextLocale;
}

export function toggleTheme() {
	if (!document.startViewTransition) {
		toggleMode();
		return;
	}
	document.startViewTransition(async () => {
		toggleMode();
		await tick();
	});
}

export async function handleShare(shareData: ShareData2): Promise<boolean> {
	if (navigator.share && navigator.canShare?.(shareData))
		try {
			await navigator.share(shareData);
			return false;
		} catch (e) {
			console.debug(e);
			if (e instanceof Error && e.name === 'AbortError') return false;
		}

	try {
		await navigator.clipboard.writeText(shareData.text);
		return true;
	} catch (e) {
		console.error('Failed to copy link:', e);
		return false;
	}
}
