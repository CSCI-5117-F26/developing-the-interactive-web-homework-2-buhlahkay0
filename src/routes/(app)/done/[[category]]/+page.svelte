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

<div class="flex items-center justify-between">
	<h1 class="text-2xl font-bold">{title}</h1>
	<a href={backLink} class="link text-sm">Back to to-dos</a>
</div>

{#if data.todos.length === 0}
	<p class="pt-4 text-base-content/70">Nothing done yet.</p>
{:else}
	<TodoList todos={data.todos} categories={data.categories} done={true} />
{/if}

<ViewSwitcher label={title} categories={data.categories} />
