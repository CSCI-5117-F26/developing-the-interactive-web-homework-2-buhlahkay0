<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>{page.status}</title>
</svelte:head>

<div class="hero min-h-[70vh]">
	<div class="hero-content text-center">
		<div class="max-w-md">
			<h1 class="text-6xl font-bold">{page.status}</h1>
			{#if page.status === 404}
				<p class="py-6 text-base-content/70">Sorry, couldn't find that page.</p>
			{:else}
				<p class="py-6 text-base-content/70">Something went wrong.</p>
			{/if}
			<a href="/todos" class="btn btn-neutral">Back to to-dos</a>
		</div>
	</div>
</div>
