<script lang="ts">
	import { authClient } from '#lib/auth-client.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	async function signIn() {
		await authClient.signIn.social({
			provider: 'google',
			callbackURL: '/'
		});
	}
</script>

<svelte:head>
	<title>Blake's A+ To-Do App</title>
</svelte:head>

<div class="hero min-h-[70vh]">
	<div class="hero-content text-center">
		<div class="max-w-md">
			<h1 class="text-4xl font-bold">Blake's A+ To-Do App</h1>
			<p class="py-6 text-base-content/70">
				Sign in to see your to-dos.
			</p>
			<button class="btn btn-neutral" onclick={signIn}>Sign in with Google</button>

			{#if data.email}
				<p class="pt-4">Signed in as {data.email}</p>
			{/if}
		</div>
	</div>
</div>
