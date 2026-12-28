<script lang="ts">
	import { getContext } from 'svelte';
	import panScript from '../pan.ts?worker&url';

	const columns = getContext<(() => number) | undefined>('polyptych-columns')?.() ?? 1;

	let {
		alt = '',
		class: className = '',
		pannable = false,
		sizes = `(min-width: 60em) ${columns > 1 ? `calc(70vw / ${columns})` : '70vw'}, 100vw`,
		...rest
	} = $props();
</script>

<svelte:head>
	{#if pannable}
		<script type="module" src={panScript}></script>
	{/if}
</svelte:head>

<img
	{alt}
	data-lightbox={pannable ? 'pan' : ''}
	{sizes}
	loading="lazy"
	class={['block js:cursor-zoom-in h-auto w-full max-w-none shadow-image outline outline-frame js:opacity-0 loaded:opacity-100 motion-safe:transition-opacity motion-safe:duration-200 motion-safe:ease-in', className]}
	{...rest}
/>
