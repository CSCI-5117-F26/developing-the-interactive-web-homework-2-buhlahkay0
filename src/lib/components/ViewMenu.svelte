<script lang="ts">
	import { page } from '$app/state';

	let { onpick }: { onpick?: () => void } = $props();

	function pick() {
		if (onpick) {
			onpick();
		}
	}
</script>

<h2 class="px-4 pb-2 text-sm font-semibold text-base-content/60">Views</h2>
<ul class="menu w-full">
	<li>
		<a href="/todos" class:menu-active={page.url.pathname === '/todos'} onclick={pick}>
			All to-dos
		</a>
	</li>
	<li>
		<a href="/done" class:menu-active={page.url.pathname === '/done'} onclick={pick}>Done</a>
	</li>
</ul>
