<script lang="ts">
	import { setContext } from 'svelte';

	let { children, cols = 0 } = $props();

	setContext('polyptych-columns', () => cols || 2);
</script>

<div
	class={[
		'flex w-full flex-col gap-2 lg:grid lg:items-start [&>figure]:w-full',
		cols ? 'lg:grid-cols-[repeat(var(--cols),minmax(0,1fr))]' : 'lg:grid-flow-col lg:auto-cols-fr'
	]}
	style:--cols={cols || null}
>
	{@render children?.()}
</div>
