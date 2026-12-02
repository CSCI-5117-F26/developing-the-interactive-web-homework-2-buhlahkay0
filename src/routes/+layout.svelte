<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="navbar border-b border-base-300 px-4">
	<a href="/" class="text-lg font-semibold">Blake's A+ To-Do App</a>
</div>

<main class="mx-auto max-w-2xl p-4">
	{@render children()}
</main>
