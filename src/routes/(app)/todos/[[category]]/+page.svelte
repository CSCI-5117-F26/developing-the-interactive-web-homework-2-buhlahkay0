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
	<div class="flex items-center gap-1">
		{#if data.category}
			<div class="tooltip tooltip-bottom" data-tip="Delete category">
				<form method="POST" action="?/deleteCategory" use:enhance={deleteSubmit}>
					<input type="hidden" name="id" value={data.category.id} />
					<button class="btn btn-square btn-ghost text-error" aria-label="Delete category">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							fill="none"
							viewBox="0 0 24 24"
							stroke-width="1.5"
							stroke="currentColor"
							class="h-6 w-6"
							aria-hidden="true"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
							/>
						</svg>
					</button>
				</form>
			</div>
		{/if}
		<div class="tooltip tooltip-bottom" data-tip="See done">
			<a href={doneLink} class="btn btn-square btn-ghost" aria-label="See done">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
					stroke-width="1.5"
					stroke="currentColor"
					class="h-6 w-6"
					aria-hidden="true"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
					/>
				</svg>
			</a>
		</div>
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
