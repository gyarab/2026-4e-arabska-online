import { m } from '$lib/paraglide/messages';
import { fail, redirect, type Actions, type ServerLoad } from '@sveltejs/kit';
import { getAuth, isGoogleConfigured } from '$lib/server/auth';

export const load: ServerLoad = async ({ locals }) => {
	if (locals.user) redirect(303, '/');
	return { googleConfigured: isGoogleConfigured() };
};

export const actions: Actions = {
	google: async ({ request }) => {
		const auth = await getAuth();
		if (!auth) return fail(503, { error: m.loginNotConfigured() });

		const result = await auth.api
			.signInSocial({
				headers: request.headers,
				body: {
					provider: 'google',
					callbackURL: '/',
					errorCallbackURL: '/login',
				},
			});

		if (!result || !result.url) return fail(503, { error: m.loginCouldNotStart() });
		redirect(303, result.url, { external: ['https://accounts.google.com'] });
	},
};
