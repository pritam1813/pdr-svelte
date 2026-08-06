<script lang="ts">
	import './layout.css';
	import '@fontsource-variable/archivo/wght.css';
	import favicon from '$lib/assets/favicon.png';
	import Header from '$lib/components/layout/Header.svelte';
	import ColumnGuide from '$lib/components/layout/ColumnGuide.svelte';

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<ColumnGuide />
<Header />
<main class="relative z-1">
	{@render children()}
</main>
