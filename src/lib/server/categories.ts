import { ObjectId } from 'mongodb';
import { db } from '#lib/server/db.js';

export async function findCategory(id: string, userId: string) {
	if (!ObjectId.isValid(id)) {
		return null;
	}

	const category = await db.collection('categories').findOne({ _id: new ObjectId(id), userId: userId });

	if (!category) {
		return null;
	}

	return {
		id: category._id.toString(),
		name: category.name
	};
}
