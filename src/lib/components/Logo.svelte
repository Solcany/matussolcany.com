<script lang="ts">
	let { class: className = '' } = $props();
</script>

<span aria-hidden="true" class={['block size-(--logo-size) shrink-0 bg-current mask-[url(/to-logo.svg)] mask-contain mask-center mask-no-repeat', className]}></span>
