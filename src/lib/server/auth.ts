import * as env from '$app/env/private';
import { getRequestEvent } from '$app/server';
import { isApprovedAccount } from '$lib/access';
import type { User } from 'better-auth/client';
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

const authByOrigin = new Map<string, ReturnType<typeof createAuth>>();

export async function getAuth() {
	const settings = getGoogleSettings();
	if (!settings) return null;

	const baseURL = getAuthOrigin(getRequestEvent().url) ?? settings.baseURL;
	const cachedAuth = authByOrigin.get(baseURL);
	if (cachedAuth) return cachedAuth;
	console.debug('no cachedAuth')

	const pending = Promise.allSettled(authByOrigin.values()).then(() => {
		return createAuth(db, {
			...settings,
			baseURL,
			plugins: [sveltekitCookies(getRequestEvent)],
			migrate: false,
		});
	});

	authByOrigin.set(baseURL, pending);

	return pending;
}

export async function getUser(
	auth: Awaited<ReturnType<typeof createAuth>>,
	headers: Headers,
): Promise<User | null> {
	const session = await auth.api.getSession({ headers });
	if (!session) return null;

	const user = session.user;
	if (!isApprovedAccount(user.email, user.emailVerified)) return null;

	return user ?? null;
}
