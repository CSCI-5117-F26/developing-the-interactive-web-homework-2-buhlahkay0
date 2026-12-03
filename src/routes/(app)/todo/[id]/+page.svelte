<script lang="ts">
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<svelte:head>
	<title>Edit to-do</title>
</svelte:head>

<div class="flex items-center gap-2">
	<div class="tooltip tooltip-bottom" data-tip="Back to to-dos">
		<a href="/todos" class="btn btn-square btn-ghost" aria-label="Back to to-dos">
			<svg
				xmlns="http://www.w3.org/2000/svg"
				fill="none"
				viewBox="0 0 24 24"
				stroke-width="1.5"
				stroke="currentColor"
				class="h-6 w-6"
				aria-hidden="true"
			>
				<path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
			</svg>
		</a>
	</div>
	<h1 class="text-2xl font-bold">To-do</h1>
	{#if data.todo.done}
		<span class="badge badge-neutral">Done</span>
	{/if}
</div>

<form method="POST" action="?/save" class="mt-4">
	<textarea name="text" rows="6" class="textarea w-full">{data.todo.text}</textarea>

	<label for="category" class="mt-2 block text-sm font-semibold">Category</label>
	<select id="category" name="categoryId" class="select mt-1 w-full">
		<option value="">No category</option>
		{#each data.categories as category (category.id)}
			<option value={category.id} selected={category.id === data.todo.categoryId}>
				{category.name}
			</option>
		{/each}
	</select>

	{#if form?.error}
		<p class="pt-2 text-sm text-error">{form.error}</p>
	{/if}
	{#if form?.saved}
		<p class="pt-2 text-sm text-success">Saved.</p>
	{/if}

	<button class="btn mt-2 btn-primary">Save</button>
</form>

{#if !data.todo.done}
	<form method="POST" action="?/done" class="mt-4">
		<button class="btn">Mark done</button>
	</form>
{/if}
