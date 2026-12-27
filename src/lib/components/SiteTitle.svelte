<script lang="ts">
	import Logo from './Logo.svelte';

	let { children, href } = $props();
</script>

<a
	{href}
	class="inline-flex items-center gap-2 pb-4 text-center font-display font-bold text-display text-ink hover:text-accent hover:underline focus-visible:text-accent focus-visible:underline lg:pb-0 lg:text-left"
>
	<!-- <Logo /> -->
	<span>{@render children?.()}</span> 
</a>
