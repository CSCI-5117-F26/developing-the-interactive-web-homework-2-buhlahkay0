import { error, fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { ObjectId } from 'mongodb';
import { db } from '#lib/server/db.js';
import { findCategory } from '#lib/server/categories.js';

export const load: PageServerLoad = async ({ params, locals }) => {
	if (!locals.user) {
		redirect(303, '/');
	}

	if (!ObjectId.isValid(params.id)) {
		error(404, 'Not found');
	}

	const todo = await db
		.collection('todos')
		.findOne({ _id: new ObjectId(params.id), userId: locals.user.id });

	if (!todo) {
		error(404, 'Not found');
	}

	return {
		todo: {
			id: todo._id.toString(),
			text: todo.text,
			done: todo.done,
			categoryId: todo.categoryId
		}
	};
};

export const actions: Actions = {
	save: async ({ params, request, locals }) => {
		if (!locals.user) {
			redirect(303, '/');
		}

		if (!ObjectId.isValid(params.id)) {
			error(404, 'Not found');
		}

		const formData = await request.formData();
		const text = formData.get('text');

		if (typeof text !== 'string' || text.trim() === '') {
			return fail(400, { error: 'A to-do item cannot be empty.' });
		}

		const categoryValue = formData.get('categoryId');
		let categoryId = null;
		if (typeof categoryValue === 'string' && categoryValue !== '') {
			const category = await findCategory(categoryValue, locals.user.id);
			if (!category) {
				return fail(400, { error: 'Could not find that category.' });
			}
			categoryId = category.id;
		}

		const result = await db
			.collection('todos')
			.updateOne(
				{ _id: new ObjectId(params.id), userId: locals.user.id },
				{ $set: { text: text.trim(), categoryId: categoryId } }
			);

		if (result.matchedCount === 0) {
			error(404, 'Not found');
		}

		return { saved: true };
	},

	done: async ({ params, locals }) => {
		if (!locals.user) {
			redirect(303, '/');
		}

		if (!ObjectId.isValid(params.id)) {
			error(404, 'Not found');
		}

		const result = await db
			.collection('todos')
			.updateOne(
				{ _id: new ObjectId(params.id), userId: locals.user.id },
				{ $set: { done: true } }
			);

		if (result.matchedCount === 0) {
			error(404, 'Not found');
		}
	}
};
