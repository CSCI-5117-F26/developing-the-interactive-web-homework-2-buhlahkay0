<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import { goto } from '$app/navigation';
	import { authClient } from '#lib/auth-client.js';

	let { children, data }: LayoutProps = $props();

	async function signOut() {
		await authClient.signOut();
		goto('/', { invalidateAll: true });
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="navbar border-b border-base-300 px-4">
	<div class="flex-1">
		<a href="/" class="text-lg font-semibold">Blake's A+ To-Do App</a>
	</div>
	{#if data.signedIn}
		<button class="btn btn-ghost btn-sm" onclick={signOut}>Log out</button>
	{/if}
</div>

<main class="mx-auto max-w-2xl p-4">
	{@render children()}
</main>
