<script lang="ts">
	import { enhance } from '$app/forms';

	type Todo = {
		id: string;
		text: string;
		categoryId: string | null;
	};

	type Category = {
		id: string;
		name: string;
	};

	let { todos, categories, done }: { todos: Todo[]; categories: Category[]; done: boolean } =
		$props();

	function submitForm(event: Event) {
		const checkbox = event.currentTarget as HTMLInputElement;
		checkbox.form?.requestSubmit();
	}

	function categoryName(id: string | null) {
		for (const category of categories) {
			if (category.id === id) {
				return category.name;
			}
		}
		return '';
	}
</script>

<ul class="mt-4 divide-y divide-base-300 border-y border-base-300">
	{#each todos as todo (todo.id)}
		<li class="flex items-center gap-3 py-3">
			{#if done}
				<input
					type="checkbox"
					class="checkbox checkbox-sm"
					aria-label="Done"
					checked
					disabled
				/>
				<a
					href="/todo/{todo.id}"
					class="min-w-0 flex-1 truncate text-base-content/50 line-through hover:underline"
				>
					{todo.text}
				</a>
			{:else}
				<form method="POST" action="?/done" use:enhance class="flex">
					<input type="hidden" name="id" value={todo.id} />
					<input
						type="checkbox"
						class="checkbox checkbox-sm"
						aria-label="Mark done"
						onchange={submitForm}
					/>
				</form>
				<a href="/todo/{todo.id}" class="min-w-0 flex-1 truncate hover:underline">{todo.text}</a>
			{/if}

			{#if categoryName(todo.categoryId) !== ''}
				<a
					href={done ? '/done/' + todo.categoryId : '/todos/' + todo.categoryId}
					class="badge shrink-0 badge-sm badge-primary"
				>
					{categoryName(todo.categoryId)}
				</a>
			{/if}
		</li>
	{/each}
</ul>
