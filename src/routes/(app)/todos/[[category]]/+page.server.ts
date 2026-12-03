import { error, fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { ObjectId } from 'mongodb';
import { db } from '#lib/server/db.js';
import { findCategory } from '#lib/server/categories.js';

export const load: PageServerLoad = async ({ params, locals }) => {
	if (!locals.user) {
		redirect(303, '/');
	}

	const filter: { userId: string; done: boolean; categoryId?: string } = {
		userId: locals.user.id,
		done: false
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

export const actions: Actions = {
	add: async ({ params, request, locals }) => {
		if (!locals.user) {
			redirect(303, '/');
		}

		const formData = await request.formData();
		const text = formData.get('text');

		if (typeof text !== 'string' || text.trim() === '') {
			return fail(400, { error: 'Type something first.' });
		}

		let categoryId = null;
		if (params.category) {
			const category = await findCategory(params.category, locals.user.id);
			if (!category) {
				error(404, 'Not found');
			}
			categoryId = category.id;
		}

		await db.collection('todos').insertOne({
			userId: locals.user.id,
			text: text.trim(),
			done: false,
			createdAt: new Date(),
			categoryId: categoryId
		});
	},

	done: async ({ request, locals }) => {
		if (!locals.user) {
			redirect(303, '/');
		}

		const formData = await request.formData();
		const id = formData.get('id');

		if (typeof id !== 'string' || !ObjectId.isValid(id)) {
			return fail(400, { error: 'Could not find that item.' });
		}

		await db
			.collection('todos')
			.updateOne({ _id: new ObjectId(id), userId: locals.user.id }, { $set: { done: true } });
	},

	createCategory: async ({ request, locals }) => {
		if (!locals.user) {
			redirect(303, '/');
		}

		const formData = await request.formData();
		const name = formData.get('name');

		if (typeof name !== 'string' || name.trim() === '') {
			return fail(400, { error: 'Category needs name.' });
		}

		await db.collection('categories').insertOne({
			userId: locals.user.id,
			name: name.trim()
		});
	},

	deleteCategory: async ({ request, locals }) => {
		if (!locals.user) {
			redirect(303, '/');
		}

		const formData = await request.formData();
		const id = formData.get('id');

		if (typeof id !== 'string' || !ObjectId.isValid(id)) {
			return fail(400, { error: 'Could not find that category.' });
		}

		await db
			.collection('categories')
			.deleteOne({ _id: new ObjectId(id), userId: locals.user.id });

		redirect(303, '/todos');
	}
};
