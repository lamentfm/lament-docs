<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { Languages } from 'lucide-svelte';
	import { langOf, localize } from '$lib/i18n';

	const lang = $derived(langOf(page.url.pathname));
	const other = $derived(lang === 'id' ? 'en' : 'id');
	const label = $derived(other === 'id' ? 'Ganti ke Bahasa Indonesia' : 'Switch to English');
</script>

<a
	href={resolve(localize(page.url.pathname, other) as '/')}
	hreflang={other}
	data-sveltekit-noscroll
	class="flex h-9 shrink-0 items-center gap-1 rounded-md border border-surface-2 bg-surface-1 px-1.5 text-xs font-semibold transition-colors hover:border-surface-3 md:h-8"
	aria-label={label}
	title={label}
>
	<Languages size={14} class="mx-0.5 text-text-muted" />
	{#each ['en', 'id'] as code (code)}
		<span
			class="rounded-sm px-1.5 py-0.5 uppercase {code === lang
				? 'bg-accent text-white'
				: 'text-text-muted'}">{code}</span
		>
	{/each}
</a>
