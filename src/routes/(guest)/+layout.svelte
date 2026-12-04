<script lang="ts">
	import 'remixicon/fonts/remixicon.css';
	import '/src/routes/layout.css';
	import { ModeWatcher } from 'mode-watcher';

	let { children } = $props();
</script>

<ModeWatcher disableTransitions={false} />
{@render children()}
