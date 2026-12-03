<script lang="ts">
	import type { PageProps } from './$types';
	import { enhance } from '$app/forms';

	let { data, form }: PageProps = $props();

	function submitForm(event: Event) {
		const checkbox = event.currentTarget as HTMLInputElement;
		checkbox.form?.requestSubmit();
	}
</script>

<svelte:head>
	<title>Your to-dos</title>
</svelte:head>

<h1 class="text-2xl font-bold">Your to-dos</h1>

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
	<ul class="mt-4 divide-y divide-base-300 border-y border-base-300">
		{#each data.todos as todo (todo.id)}
			<li class="flex items-center gap-3 py-3">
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
			</li>
		{/each}
	</ul>
{/if}
