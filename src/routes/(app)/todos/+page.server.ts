import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { db } from '#lib/server/db.js';

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) {
		redirect(303, '/');
	}

	const results = await db
		.collection('todos')
		.find({ userId: locals.user.id, done: false })
		.sort({ createdAt: -1 })
		.toArray();

	const todos = [];
	for (const todo of results) {
		todos.push({
			id: todo._id.toString(),
			text: todo.text,
			categoryId: todo.categoryId
		});
	}

	return { todos };
};

export const actions: Actions = {
	add: async ({ request, locals }) => {
		if (!locals.user) {
			redirect(303, '/');
		}

		const formData = await request.formData();
		const text = formData.get('text');

		if (typeof text !== 'string' || text.trim() === '') {
			return fail(400, { error: 'Type something first.' });
		}

		await db.collection('todos').insertOne({
			userId: locals.user.id,
			text: text.trim(),
			done: false,
			createdAt: new Date(),
			categoryId: null
		});
	}
};
