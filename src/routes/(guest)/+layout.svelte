<script lang="ts">
	import { ModeWatcher } from 'mode-watcher';
	import 'remixicon/fonts/remixicon.css';
	import '/src/routes/layout.css';

	let { children } = $props();
</script>

<ModeWatcher disableTransitions={false} />
{@render children()}
