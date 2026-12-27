<script lang="ts">
	let { children, center = false, end = false } = $props();
</script>

<li
	aria-hidden={center || undefined}
	class={[
		'w-full lg:w-3/10',
		center ? 'flex py-2 lg:py-0 lg:justify-center lg:self-center' : 'block lg:inline-block',
		end && 'self-center py-2 text-left font-body text-body text-ink lg:py-0 lg:text-right'
	]}
>
	{@render children?.()}
</li>
