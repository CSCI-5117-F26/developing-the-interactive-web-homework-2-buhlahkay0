<script lang="ts">
	import type { PageProps } from './$types';
	import { enhance } from '$app/forms';
	import TodoList from '#lib/components/TodoList.svelte';
	import ViewSwitcher from '#lib/components/ViewSwitcher.svelte';

	let { data, form }: PageProps = $props();
</script>

<svelte:head>
	<title>Your to-dos</title>
</svelte:head>

<div class="flex items-center justify-between">
	<h1 class="text-2xl font-bold">Your to-dos</h1>
	<a href="/done" class="link text-sm">See done</a>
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
	<TodoList todos={data.todos} done={false} />
{/if}

<ViewSwitcher label="All to-dos" categories={data.categories} />
