<script lang="ts">
	import script from '../lightbox.ts?worker&url';
</script>

<svelte:head>
	<script type="module" src={script}></script>
</svelte:head>

<dialog
	data-lightbox
	closedby="any"
	tabindex="-1"
	aria-label="Full size image"
	class="group m-auto max-h-none max-w-none overflow-visible border-0 outline-none bg-transparent p-0 backdrop:bg-backdrop/70"
>
	<figure class="group-data-pan:fixed group-data-pan:inset-0 group-data-pan:px-18 group-data-pan:max-lg:py-18 group-data-pan:cursor-grab group-data-pan:touch-none group-data-pan:select-none group-data-pan:active:cursor-grabbing">
		<div class="group-data-pan:relative group-data-pan:size-full group-data-pan:overflow-hidden">
			<img alt="" class="block h-auto w-full outline outline-frame group-data-pan:absolute group-data-pan:top-0 group-data-pan:left-0 group-data-pan:max-w-none group-data-pan:origin-top-left" />
		</div>
		<figcaption class="py-1 font-body text-body text-ink empty:hidden group-data-pan:hidden"></figcaption>
	</figure>
	<form method="dialog">
		<button
			aria-label="Close"
			class="fixed top-4 right-4 flex size-14 cursor-pointer items-center justify-center text-[#fff] dark:text-ink hover:text-accent focus-visible:text-accent"
		>
			<span class="block size-10 bg-current mask-[url(/x.svg)] mask-contain mask-center mask-no-repeat"></span>
		</button>
	</form>
</dialog>
