import { m } from '$lib/paraglide/messages';
import { fail, redirect } from '@sveltejs/kit';

export const actions: Actions = {
	google: async ({ request }) => {
		const auth = await getAuth();
		if (!auth) return fail(503, { error: m.loginNotConfigured() });

		const result = await auth.api
			.signInSocial({
				headers: request.headers,
				body: {
					provider: 'google',
					callbackURL: '/overview',
					errorCallbackURL: '/login',
				},
			})
			.catch(() => null);

		if (!result.url) return fail(503, { error: m.loginCouldNotStart() });
		redirect(303, result.url);
	},
};
