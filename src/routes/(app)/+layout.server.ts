import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';
import { db } from '#lib/server/db.js';

export const load: LayoutServerLoad = async ({ locals }) => {
	if (!locals.user) {
		redirect(303, '/');
	}

	const results = await db
		.collection('categories')
		.find({ userId: locals.user.id })
		.sort({ name: 1 })
		.toArray();

	const categories = [];
	for (const category of results) {
		categories.push({
			id: category._id.toString(),
			name: category.name
		});
	}

	return { categories };
};
