<script lang="ts">
	import type { LayoutProps } from './$types';
	import ViewMenu from '#lib/components/ViewMenu.svelte';

	let { data, children }: LayoutProps = $props();
</script>

<div class="flex">
	<aside class="hidden min-h-[calc(100vh-4rem)] w-60 shrink-0 border-r border-base-300 lg:block">
		<div class="sticky top-0 py-4">
			<ViewMenu categories={data.categories} />
		</div>
	</aside>

	<div class="mx-auto w-full max-w-2xl min-w-0 p-4">
		{@render children()}
	</div>
</div>
