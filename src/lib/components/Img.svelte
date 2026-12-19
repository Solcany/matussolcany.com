<script lang="ts">
	import panScript from '../pan.ts?worker&url';

	let { alt = '', class: className = '', pannable = false, ...rest } = $props();
</script>

<svelte:head>
	{#if pannable}
		<script type="module" src={panScript}></script>
	{/if}
</svelte:head>

<img
	{alt}
	data-lightbox={pannable ? 'pan' : ''}
	sizes="(min-width: 60em) 70vw, 100vw"
	loading="lazy"
	class={['block js:cursor-zoom-in h-auto w-full max-w-none shadow-image outline outline-frame js:opacity-0 loaded:opacity-100 motion-safe:transition-opacity motion-safe:duration-200 motion-safe:ease-in', className]}
	{...rest}
/>
