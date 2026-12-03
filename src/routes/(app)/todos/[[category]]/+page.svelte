<script lang="ts">
	import type { PageProps } from './$types';
	import { enhance } from '$app/forms';
	import type { SubmitFunction } from '$app/forms';
	import TodoList from '#lib/components/TodoList.svelte';
	import ViewSwitcher from '#lib/components/ViewSwitcher.svelte';

	let { data, form }: PageProps = $props();

	let title = $derived(data.category ? data.category.name : 'Your to-dos');
	let label = $derived(data.category ? data.category.name : 'All to-dos');
	let doneLink = $derived(data.category ? '/done/' + data.category.id : '/done');

	const deleteSubmit: SubmitFunction = ({ cancel }) => {
		if (!confirm('Delete this category? Its to-dos will not be deleted.')) {
			cancel();
		}
	};
</script>

<svelte:head>
	<title>{title}</title>
</svelte:head>

<div class="flex items-center justify-between">
	<h1 class="text-2xl font-bold">{title}</h1>
	<div class="flex items-center gap-2">
		{#if data.category}
			<form method="POST" action="?/deleteCategory" use:enhance={deleteSubmit}>
				<input type="hidden" name="id" value={data.category.id} />
				<button class="btn btn-ghost btn-sm text-error">Delete category</button>
			</form>
		{/if}
		<a href={doneLink} class="link text-sm">See done</a>
	</div>
</div>

<form method="POST" action="?/add" use:enhance class="mt-4 flex gap-2">
	<input
		type="text"
		name="text"
		placeholder="What do you need to do?"
		class="input w-full"
		autocomplete="off"
	/>
	<button class="btn btn-primary">Add</button>
</form>

{#if form?.error}
	<p class="pt-2 text-sm text-error">{form.error}</p>
{/if}

{#if data.todos.length === 0}
	<p class="pt-4 text-base-content/70">No to-dos yet.</p>
{:else}
	<TodoList todos={data.todos} categories={data.categories} done={false} />
{/if}

<ViewSwitcher {label} categories={data.categories} />
