<script lang="ts">
	let { children, align = 'center' }: { children?: import('svelte').Snippet; align?: 'center' | 'start' } = $props();
</script>

<div class={['flex w-full outline-frame has-[>video]:bg-[#000] has-[>video]:outline [&>video]:outline-0 lg:[&>img]:w-[calc(50%-0.25rem)]', align === 'start' ? 'justify-start' : 'justify-center']}>
	{@render children?.()}
</div>
