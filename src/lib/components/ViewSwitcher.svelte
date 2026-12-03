<script lang="ts">
	import ViewMenu from '#lib/components/ViewMenu.svelte';

	type Category = {
		id: string;
		name: string;
	};

	let { label, categories }: { label: string; categories: Category[] } = $props();

	let sheet: HTMLDialogElement;

	function openSheet() {
		sheet.showModal();
	}

	function closeSheet() {
		sheet.close();
	}
</script>

<div class="h-24 lg:hidden"></div>

<div class="pointer-events-none fixed right-0 bottom-6 left-0 z-10 flex justify-center lg:hidden">
	<button class="btn pointer-events-auto rounded-full shadow-lg btn-neutral" onclick={openSheet}>
		{label}
		<svg
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 20 20"
			fill="currentColor"
			class="h-4 w-4"
			aria-hidden="true"
		>
			<path
				fill-rule="evenodd"
				d="M14.77 12.79a.75.75 0 0 1-1.06-.02L10 8.832 6.29 12.77a.75.75 0 1 1-1.08-1.04l4.25-4.5a.75.75 0 0 1 1.08 0l4.25 4.5a.75.75 0 0 1-.02 1.06Z"
				clip-rule="evenodd"
			/>
		</svg>
	</button>
</div>

<dialog bind:this={sheet} class="modal modal-bottom">
	<div class="modal-box mx-auto max-w-md">
		<ViewMenu {categories} onpick={closeSheet} />
	</div>
	<form method="dialog" class="modal-backdrop">
		<button>close</button>
	</form>
</dialog>
