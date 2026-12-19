<script lang="ts">
	let { children, cols = 0 } = $props();
</script>

<div
	class={[
		'flex w-full flex-col gap-2 lg:grid lg:items-center [&>figure]:w-full',
		cols ? 'lg:grid-cols-[repeat(var(--cols),minmax(0,1fr))]' : 'lg:grid-flow-col lg:auto-cols-fr'
	]}
	style:--cols={cols || null}
>
	{@render children?.()}
</div>
