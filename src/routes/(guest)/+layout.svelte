<script lang="ts">
	import { ModeWatcher } from 'mode-watcher';
	import '/src/routes/layout.css';
	import 'remixicon/fonts/remixicon.css';

	let { children } = $props();
</script>

<ModeWatcher />
{@render children()}
