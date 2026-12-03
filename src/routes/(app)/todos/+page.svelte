<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Your to-dos</title>
</svelte:head>

<h1 class="text-2xl font-bold">Your to-dos</h1>

{#if data.todos.length === 0}
	<p class="pt-4 text-base-content/70">No to-dos yet.</p>
{:else}
	<ul class="mt-4 divide-y divide-base-300 border-y border-base-300">
		{#each data.todos as todo (todo.id)}
			<li class="py-3">
				<a href="/todo/{todo.id}" class="block truncate hover:underline">{todo.text}</a>
			</li>
		{/each}
	</ul>
{/if}
