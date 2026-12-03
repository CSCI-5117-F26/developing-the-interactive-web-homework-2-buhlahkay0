<script lang="ts">
	import type { PageProps } from './$types';
	import TodoList from '#lib/components/TodoList.svelte';
	import ViewSwitcher from '#lib/components/ViewSwitcher.svelte';

	let { data }: PageProps = $props();

	let title = $derived(data.category ? 'Done: ' + data.category.name : 'Done');
	let backLink = $derived(data.category ? '/todos/' + data.category.id : '/todos');
</script>

<svelte:head>
	<title>{title}</title>
</svelte:head>

<div class="flex items-center gap-2">
	<div class="tooltip tooltip-bottom" data-tip="Back to to-dos">
		<a href={backLink} class="btn btn-square btn-ghost" aria-label="Back to to-dos">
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
	<h1 class="text-2xl font-bold">{title}</h1>
</div>

{#if data.todos.length === 0}
	<p class="pt-4 text-base-content/70">Nothing done yet.</p>
{:else}
	<TodoList todos={data.todos} categories={data.categories} done={true} />
{/if}

<ViewSwitcher label={title} categories={data.categories} />
