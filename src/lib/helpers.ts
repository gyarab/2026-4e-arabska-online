export const loremIpsum = `Lorem ipsum dolor sit amet, consectetur adipiscing elit.`;

export function getInitials(name: string) {
	return name
		.trim()
		.split(/\s+/, 2)
		.map((part) => part[0].toUpperCase())
		.join('');
}

import { navbar } from '$lib/navbar.svelte';
import { getLocale, locales, setLocale } from '$lib/paraglide/runtime';

export let currentLocale = getLocale();

export function changeLocale() {
	navbar.open = false;
	const current = locales.indexOf(currentLocale);
	const nextLocale = locales[(current + 1) % locales.length];
	setLocale(nextLocale);
	currentLocale = nextLocale;
}
