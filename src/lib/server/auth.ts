import * as env from '$app/env/private';
import { getRequestEvent } from '$app/server';
import { resolveRole } from '$lib/access';
import type { AuthUser } from '$lib/types';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { createAuth } from './auth-config';
import { db } from './db';

function getGoogleSettings() {
	const {
		BETTER_AUTH_URL: baseURL,
		BETTER_AUTH_SECRET: secret,
		GOOGLE_CLIENT_ID: clientId,
		GOOGLE_CLIENT_SECRET: clientSecret,
	} = env;

	if (!baseURL || !secret || secret.length < 32 || !clientId || !clientSecret)
		return null;

	return { baseURL, secret, clientId, clientSecret };
}

export function isGoogleConfigured() {
	return getGoogleSettings() !== null;
}

export function getAuthOrigin(url: URL) {
	// return url.origin === env.BETTER_AUTH_URL ? url.origin : env.BETTER_AUTH_URL;
	return env.BETTER_AUTH_URL ? env.BETTER_AUTH_URL : url.origin;
}

let authPromise: ReturnType<typeof createAuth> | null = null;

export async function getAuth() {
	const settings = getGoogleSettings();
	if (!settings) return null;

	if (!authPromise)
		try {
			const baseURL = getAuthOrigin(getRequestEvent().url) ?? settings.baseURL;
			console.debug('no cachedAuth');

			authPromise = createAuth(db, {
				...settings,
				baseURL,
				plugins: [sveltekitCookies(getRequestEvent)],
				migrate: false,
			});
		} catch (err) {
			authPromise = null;
			throw err;
		}

	return authPromise;
}

export async function getUser(
	auth: Awaited<ReturnType<typeof createAuth>>,
	headers: Headers,
): Promise<AuthUser | null> {
	const session = await auth.api.getSession({ headers });
	if (!session) return null;

	const user = session.user;
	if (resolveRole(user.email, user.emailVerified) === null) return null;

	return user ?? null;
}
