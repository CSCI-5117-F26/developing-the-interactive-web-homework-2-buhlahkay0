import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (locals.user) {
		return { email: locals.user.email };
	}

	return { email: null };
};
