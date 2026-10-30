import { fail } from '@sveltejs/kit';
import type { RequestEvent } from './$types';

const cookieSetupAction = async (
	event: RequestEvent,
	name: string,
	allowed: string[],
) => {
	const data = await event.request.formData();
	if (!data.has(name)) return fail(400);

	const value = data.get(name) as string;
	if (!allowed.includes(value)) return fail(400);

	event.cookies.set(name, value, { path: '/' });

	return {};
};

export const actions = {
	// setDarkMode:
	// 	async (event) =>
	// 		await cookieSetupAction(event, 'darkMode', ['dark', 'light']),
};
