import { getAuth } from '$lib/server/auth';
import { redirect, type RequestHandler } from '@sveltejs/kit';

export const POST: RequestHandler = async ({ request }) => {
	const auth = await getAuth();
	if (auth) await auth.api.signOut({ headers: request.headers });

	redirect(303, '/login');
};
