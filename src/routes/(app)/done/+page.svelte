<script lang="ts">
	import type { PageProps } from './$types';
	import TodoList from '#lib/components/TodoList.svelte';
	import ViewSwitcher from '#lib/components/ViewSwitcher.svelte';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Done</title>
</svelte:head>

<div class="flex items-center justify-between">
	<h1 class="text-2xl font-bold">Done</h1>
	<a href="/todos" class="link text-sm">Back to to-dos</a>
</div>

{#if data.todos.length === 0}
	<p class="pt-4 text-base-content/70">Nothing done yet.</p>
{:else}
	<TodoList todos={data.todos} done={true} />
{/if}

<ViewSwitcher label="Done" categories={data.categories} />
