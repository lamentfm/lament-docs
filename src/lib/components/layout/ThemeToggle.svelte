<script lang="ts">
	import { Sun, Moon } from 'lucide-svelte';
	import { t } from '$lib/i18n';

	let theme = $state<'dark' | 'light'>('dark');

	// app.html has already applied the saved theme, the button only follows the page
	$effect(() => {
		if (document.documentElement.dataset.theme === 'light') theme = 'light';
	});

	function toggle() {
		theme = theme === 'dark' ? 'light' : 'dark';
		document.documentElement.setAttribute('data-theme', theme);
		localStorage.setItem('theme', theme);
	}
</script>

<button
	onclick={toggle}
	class="rounded-md text-text-primary hover:bg-surface-1 hover:text-text-primary flex items-center justify-center p-1.5 transition-colors"
	aria-label={t('Toggle theme')}
	title={t(theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode')}
>
	{#if theme === 'dark'}
		<Sun size={16} />
	{:else}
		<Moon size={16} />
	{/if}
</button>
