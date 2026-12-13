<script lang="ts">
	let {
		emoji,
		size = 'text-xl',
		style,
	}: {
		emoji: string;
		size?: string;
		style?: string;
	} = $props();
</script>

<span class="group">
	<i {style} class="{size} ri-{emoji}-line group-hover:hidden"></i>
	<i {style} class="{size} ri-{emoji}-fill not-group-hover:hidden"></i>
</span>
