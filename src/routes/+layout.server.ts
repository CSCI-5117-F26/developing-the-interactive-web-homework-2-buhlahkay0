import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals }) => {
	if (locals.user) {
		return { signedIn: true };
	}

	return { signedIn: false };
};
