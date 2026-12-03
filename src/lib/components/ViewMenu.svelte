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
<ul class="menu w-full">
	{#each categories as category (category.id)}
		<li>
			<a
				href="/todos/{category.id}"
				class:menu-active={isCategoryPage(category.id)}
				onclick={pick}
			>
				{category.name}
			</a>
		</li>
	{/each}
	<li>
		<button onclick={openNewCategory}>+ New category</button>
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
