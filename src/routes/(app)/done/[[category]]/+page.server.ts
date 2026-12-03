import { error, redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { db } from '#lib/server/db.js';
import { findCategory } from '#lib/server/categories.js';

export const load: PageServerLoad = async ({ params, locals }) => {
	if (!locals.user) {
		redirect(303, '/');
	}

	const filter: { userId: string; done: boolean; categoryId?: string } = {
		userId: locals.user.id,
		done: true
	};

	let category = null;
	if (params.category) {
		category = await findCategory(params.category, locals.user.id);
		if (!category) {
			error(404, 'Not found');
		}
		filter.categoryId = category.id;
	}

	const results = await db.collection('todos').find(filter).sort({ createdAt: -1 }).toArray();

	const todos = [];
	for (const todo of results) {
		todos.push({
			id: todo._id.toString(),
			text: todo.text,
			categoryId: todo.categoryId
		});
	}

	return { todos, category };
};
