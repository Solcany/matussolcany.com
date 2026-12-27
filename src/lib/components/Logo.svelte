<script lang="ts">
	let { class: className = '' } = $props();
</script>

<img src="/logo-black.png" alt="" width="400" height="400" class={['size-(--logo-size) shrink-0 dark:hidden', className]} />
<img src="/logo.png" alt="" width="400" height="400" class={['hidden size-(--logo-size) shrink-0 dark:block', className]} />
