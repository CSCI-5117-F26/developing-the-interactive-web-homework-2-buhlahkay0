<script lang="ts">
	import { page } from '$app/state';
	import { enhance } from '$app/forms';
	import type { SubmitFunction } from '$app/forms';

	type Category = {
		id: string;
		name: string;
	};

	let { categories, onpick }: { categories: Category[]; onpick?: () => void } = $props();

	let newCategoryDialog: HTMLDialogElement;

	function pick() {
		if (onpick) {
			onpick();
		}
	}

	function isCategoryPage(id: string) {
		if (page.url.pathname === '/todos/' + id || page.url.pathname === '/done/' + id) {
			return true;
		}
		return false;
	}

	function openNewCategory() {
		newCategoryDialog.showModal();
	}

	const createSubmit: SubmitFunction = () => {
		newCategoryDialog.close();

		return async ({ update }) => {
			await update({ navigate: false });
		};
	};

	const deleteSubmit: SubmitFunction = ({ cancel }) => {
		if (!confirm('Delete this category? Its to-dos will not be deleted.')) {
			cancel();
		}

		return async ({ update }) => {
			await update({ navigate: false });
		};
	};
</script>

<h2 class="px-4 pb-2 text-sm font-semibold text-base-content/60">Views</h2>
<ul class="menu w-full">
	<li>
		<a href="/todos" class:menu-active={page.url.pathname === '/todos'} onclick={pick}>
			All to-dos
		</a>
	</li>
	<li>
		<a href="/done" class:menu-active={page.url.pathname === '/done'} onclick={pick}>Done</a>
	</li>
</ul>

<h2 class="px-4 pt-4 pb-2 text-sm font-semibold text-base-content/60">Categories</h2>
<ul class="flex flex-col gap-1 px-2">
	{#each categories as category (category.id)}
		<li class="flex items-center gap-1">
			<a
				href="/todos/{category.id}"
				class="min-w-0 flex-1 truncate rounded-field px-3 py-1.5 text-sm hover:bg-base-200"
				class:bg-neutral={isCategoryPage(category.id)}
				class:text-neutral-content={isCategoryPage(category.id)}
				onclick={pick}
			>
				{category.name}
			</a>
			<form method="POST" action="/todos?/deleteCategory" use:enhance={deleteSubmit}>
				<input type="hidden" name="id" value={category.id} />
				<button class="btn btn-square btn-ghost btn-xs" aria-label="Delete {category.name}">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						viewBox="0 0 20 20"
						fill="currentColor"
						class="h-4 w-4"
						aria-hidden="true"
					>
						<path
							fill-rule="evenodd"
							d="M8.75 1A2.75 2.75 0 0 0 6 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 1 0 .23 1.482l.149-.022.841 10.518A2.75 2.75 0 0 0 7.596 19h4.807a2.75 2.75 0 0 0 2.742-2.53l.841-10.52.149.023a.75.75 0 0 0 .23-1.482A41.03 41.03 0 0 0 14 4.193V3.75A2.75 2.75 0 0 0 11.25 1h-2.5ZM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4ZM8.58 7.72a.75.75 0 0 0-1.5.06l.3 7.5a.75.75 0 1 0 1.5-.06l-.3-7.5Zm4.34.06a.75.75 0 1 0-1.5-.06l-.3 7.5a.75.75 0 1 0 1.5.06l.3-7.5Z"
							clip-rule="evenodd"
						/>
					</svg>
				</button>
			</form>
		</li>
	{/each}
	<li>
		<button class="btn w-full justify-start btn-ghost btn-sm font-normal" onclick={openNewCategory}>
			+ New category
		</button>
	</li>
</ul>

<dialog bind:this={newCategoryDialog} class="modal">
	<div class="modal-box max-w-sm">
		<h3 class="text-lg font-bold">New category</h3>
		<form
			method="POST"
			action="/todos?/createCategory"
			use:enhance={createSubmit}
			class="mt-4 flex gap-2"
		>
			<input
				type="text"
				name="name"
				placeholder="Category name"
				class="input w-full"
				autocomplete="off"
				required
			/>
			<button class="btn btn-primary">Create</button>
		</form>
	</div>
	<form method="dialog" class="modal-backdrop">
		<button>close</button>
	</form>
</dialog>
