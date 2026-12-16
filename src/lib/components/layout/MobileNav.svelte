<script lang="ts">
	import { X } from 'lucide-svelte';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';

	let {
		open = false,
		onclose
	}: {
		open?: boolean;
		onclose?: () => void;
	} = $props();

	const navItems = [
		{ label: 'Home', href: '/' },
		{ label: 'Docs', href: '/docs' },
		{ label: 'API', href: '/api' },
		{ label: 'Design', href: '/design' },
		{ label: 'Changelog', href: '/changelog' },
		{ label: 'GitHub', href: 'https://github.com/lamentfm', external: true }
	];

	function isActive(href: string): boolean {
		if (href === '/') return page.url.pathname === '/';
		return page.url.pathname.startsWith(href);
	}

	// Same page lists the desktop sidebars show (loaded by the docs/api routes).
	type Item = { slug: string; frontmatter: { title: string; method?: string } };
	const groups = $derived.by((): { title: string; base: string; pages: Item[] }[] => {
		const d = page.data as { sections?: { title: string; pages: Item[] }[]; allPages?: Item[] };
		if (page.url.pathname.startsWith('/docs/') && d.sections)
			return d.sections.map((s) => ({ title: s.title, base: '/docs', pages: s.pages }));
		if (page.url.pathname.startsWith('/api/') && d.allPages)
			return [{ title: 'API Reference', base: '/api', pages: d.allPages }];
		return [];
	});

	function handleNavigate() {
		onclose?.();
	}
</script>

{#if open}
	<!-- Backdrop -->
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div
		class="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm md:hidden"
		onclick={onclose}
		onkeydown={(e) => e.key === 'Escape' && onclose?.()}
	></div>

	<!-- Drawer -->
	<nav
		class="border-surface-2 bg-surface-1 fixed inset-y-0 left-0 z-50 w-[85vw] max-w-80 overflow-y-auto overscroll-contain border-r p-4 md:hidden"
		aria-label="Mobile navigation"
	>
		<div class="mb-6 flex items-center justify-between">
			<span class="text-text-primary text-sm font-semibold">Navigation</span>
			<button
				onclick={onclose}
				class="rounded-md text-text-primary hover:text-text-primary p-1"
				aria-label="Close navigation"
			>
				<X size={18} />
			</button>
		</div>

		<ul class="space-y-1">
			{#each navItems as item (item.label)}
				<li>
					{#if item.external}
						<a
							href={item.href}
							target="_blank"
							rel="noopener noreferrer"
							onclick={handleNavigate}
							class="rounded-md block px-3 py-2 text-sm transition-colors text-text-primary hover:bg-surface-2 hover:text-text-primary"
						>
							{item.label}
						</a>
					{:else}
						<a
							href={resolve(item.href as "/")}
							onclick={handleNavigate}
							class="rounded-md block px-3 py-2 text-sm transition-colors {isActive(item.href)
								? 'bg-surface-2 text-text-primary font-medium'
								: 'text-text-primary hover:bg-surface-2 hover:text-text-primary'}"
						>
							{item.label}
						</a>
					{/if}
				</li>
			{/each}
		</ul>

		{#each groups as group (group.title)}
			<div class="mt-6 border-t border-surface-2 pt-4">
				<h4 class="mb-2 px-3 text-xs font-semibold tracking-wider text-text-muted uppercase">
					{group.title}
				</h4>
				<ul class="space-y-0.5">
					{#each group.pages as item (item.slug)}
						{@const href = `${group.base}/${item.slug}`}
						<li>
							<a
								href={resolve(href as '/')}
								onclick={handleNavigate}
								aria-current={page.url.pathname === href ? 'page' : undefined}
								class="flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors {page.url
									.pathname === href
									? 'bg-accent-glow font-medium text-accent'
									: 'text-text-secondary hover:bg-surface-2 hover:text-text-primary'}"
							>
								{#if item.frontmatter.method}
									<span class="w-11 shrink-0 font-mono text-[10px] font-semibold text-text-muted"
										>{item.frontmatter.method}</span
									>
								{/if}
								{item.frontmatter.title}
							</a>
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</nav>
{/if}
