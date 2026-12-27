<script lang="ts">
	let { children } = $props();
</script>

<footer class="w-full px-4 xl:px-20 py-4">
	<ul class="flex flex-col lg:flex-row lg:items-center lg:justify-between">{@render children?.()}</ul>
</footer>
