<script lang="ts">
	import './layout.css';
	import '@fontsource-variable/archivo/wght.css';
	import favicon from '$lib/assets/favicon.png';
	import Header from '$lib/components/layout/Header.svelte';

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<Header />
<main>
	{@render children()}
</main>
