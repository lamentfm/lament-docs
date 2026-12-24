<script lang="ts">
	import './layout.css';
	import '@fontsource/space-grotesk/400.css';
	import '@fontsource/space-grotesk/500.css';
	import '@fontsource/space-grotesk/600.css';
	import '@fontsource/space-grotesk/700.css';
	import '@fontsource/inter/400.css';
	import '@fontsource/inter/500.css';
	import '@fontsource/inter/600.css';
	import '@fontsource/inter/700.css';
	// import favicon from '../../static/favicon.ico';

	import { page } from '$app/state';
	import Header from '$lib/components/Header.svelte';
	import { langOf, localize } from '$lib/i18n';
	import { renderCallouts } from '$lib/actions/renderCallouts';
	import { renderMermaid } from '$lib/actions/renderMermaid';
	import { copyCodeBlocks } from '$lib/actions/copyCodeBlocks';

	const SITE = 'https://docs.lament.rynds.my.id';

	let { children } = $props();

	$effect(() => {
		document.documentElement.lang = langOf(page.url.pathname);
	});

	const hideHeadrerRoutes = ['/login', '/register', '/forgot-password', '/reset-password'];

	let shouldHidderHeader = $derived(hideHeadrerRoutes.includes(page.url.pathname) || page.error);
</script>

<svelte:head>
	<link rel="icon" href="/favicon.svg" />
	{#if !page.error}
		{@const en = SITE + localize(page.url.pathname, 'en')}
		{@const id = SITE + localize(page.url.pathname, 'id')}
		<link rel="canonical" href={langOf(page.url.pathname) === 'id' ? id : en} />
		<link rel="alternate" hreflang="en" href={en} />
		<link rel="alternate" hreflang="id" href={id} />
		<link rel="alternate" hreflang="x-default" href={en} />
	{/if}
</svelte:head>

{#if !shouldHidderHeader}
	<Header />
{/if}

<main data-sveltekit-preload-data="hover" use:renderCallouts use:renderMermaid use:copyCodeBlocks>
	{@render children()}
</main>
