import { building } from '$app/env';
import { m } from '$lib/paraglide/messages';
import { paraglideMiddleware } from '$lib/paraglide/server';
import { getAuth, getAuthOrigin, getUser } from '$lib/server/auth';
import { redirect } from '@sveltejs/kit';
import { sequence, type Handle } from '@sveltejs/kit/hooks';
import { svelteKitHandler } from 'better-auth/svelte-kit';

const securityHeaders = {
	'X-Content-Type-Options': 'nosniff',
	'X-Frame-Options': 'DENY',
	'Cross-Origin-Opener-Policy': 'same-origin',
	'Cross-Origin-Resource-Policy': 'same-origin',
	'Permissions-Policy': 'camera=(), microphone=()',
	'Referrer-Policy': 'same-origin',
	'Cache-Control': 'private, no-store',
};

const handleSecurity: Handle = async ({ event, resolve }) => {
	const response = await resolve(event);

	for (const [header, value] of Object.entries(securityHeaders))
		response.headers.set(header, value);

	response.headers.set('Strict-Transport-Security', 'max-age=15768000');

	return response;
};

const handleParaglide: Handle = ({ event, resolve }) =>
	paraglideMiddleware(event.request, ({ request, locale }) => {
		return resolve(
			{ ...event, request },
			{ transformPageChunk: ({ html }) => html.replace('%paraglide.lang%', locale) },
		);
	});

const handlePortal: Handle = async ({ event, resolve }) => {
	if (building) return resolve(event);

	const origin = event.request.headers.get('origin');
	const authOrigin = getAuthOrigin(event.url);
	if (origin && origin !== authOrigin)
		return new Response('Invalid request origin', { status: 403 });

	try {
		const clientAddress = event.getClientAddress();
		if (clientAddress) event.request.headers.set('x-ao-client-ip', clientAddress);
	} catch (error) {
		if (error instanceof Error && error.message === 'Could not determine clientAddress')
			console.warn(error.message, 'continuing without ip track');
		else throw error;
	}

	const auth = await getAuth();
	const authRoute = event.url.pathname.startsWith('/api/auth');
	const loginRoute = event.route.id === '/(guest)/login';

	event.locals.user =
		authRoute || !auth ? null : await getUser(auth, event.request.headers);
	const publicRoute = authRoute || loginRoute;
	if (!event.locals.user && !publicRoute) redirect(303, '/login');

	let response: Response;
	if (auth) response = await svelteKitHandler({ event, resolve, auth, building });
	else if (authRoute) response = new Response(m.loginNotConfigured(), { status: 500 });
	else response = await resolve(event);

	return response;
};

export const handle: Handle = sequence(handleSecurity, handleParaglide, handlePortal);
