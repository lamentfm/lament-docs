<script lang="ts">
	import { ArrowLeft, ArrowRight } from 'lucide-svelte';
	import type { DocPage, ApiDocPage } from '$lib/types/docs';
	import { resolve } from '$app/paths';
	import { href, t } from '$lib/i18n';

	let {
		prev,
		next
	}: {
		prev?: DocPage | ApiDocPage;
		next?: DocPage | ApiDocPage;
	} = $props();

	function getHref(page: DocPage | ApiDocPage): string {
		// Check if it has 'category' field (DocPage) or not (ApiDocPage)
		if ('category' in page) {
			return href(`/docs/${page.slug}`);
		}
		return href(`/api/${page.slug}`);
	}
</script>

{#if prev || next}
	<div class="border-surface-2 mt-12 flex items-stretch gap-4 border-t pt-6">
		{#if prev}
			<a
				href={resolve(getHref(prev) as "/")}
				class="group rounded-md border-surface-2 hover:border-surface-2 hover:bg-surface-1 flex flex-1 flex-col border px-4 py-3 transition-colors"
			>
				<span class="text-text-primary mb-1 flex items-center gap-1 text-xs">
					<ArrowLeft size={12} />
					{t('Previous')}
				</span>
				<span class="text-text-primary group-hover:text-text-primary text-sm font-medium">
					{prev.frontmatter.title}
				</span>
			</a>
		{:else}
			<div class="flex-1"></div>
		{/if}

		{#if next}
			<a
				href={resolve(getHref(next) as "/")}
				class="group rounded-md border-surface-2 hover:border-surface-2 hover:bg-surface-1 flex flex-1 flex-col items-end border px-4 py-3 transition-colors"
			>
				<span class="text-text-primary mb-1 flex items-center gap-1 text-xs">
					{t('Next')}
					<ArrowRight size={12} />
				</span>
				<span class="text-text-primary group-hover:text-text-primary text-sm font-medium">
					{next.frontmatter.title}
				</span>
			</a>
		{:else}
			<div class="flex-1"></div>
		{/if}
	</div>
{/if}
