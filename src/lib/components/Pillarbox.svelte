<script lang="ts">
	let { children } = $props();
</script>

<div class="flex w-full justify-center outline-frame has-[>video]:bg-[#000] has-[>video]:outline [&>video]:outline-0 lg:[&>img]:w-[calc(50%-0.25rem)]">
	{@render children?.()}
</div>
