import type { DocPage, DocSection, MDModule, DocFrontmatter, Lang } from '$lib/types/docs';
import { toIdPath } from '$lib/i18n';

const SECTION_ORDER: Record<string, number> = {
	'getting-started': 1,
	architecture: 2,
	development: 3,
	infrastructure: 4,
	scraper: 5,
	media: 6,
	security: 7,
	operations: 8
};

const SECTION_LABELS: Record<string, string> = {
	'getting-started': 'Getting Started',
	architecture: 'Architecture',
	development: 'Development',
	infrastructure: 'Infrastructure',
	scraper: 'Scraper',
	media: 'Media',
	security: 'Security',
	operations: 'Operations'
};

function slugToTitle(slug: string): string {
	return slug
		.split('-')
		.map((w) => w.charAt(0).toUpperCase() + w.slice(1))
		.join(' ');
}

function parseFrontmatter(raw: unknown): Partial<DocFrontmatter> {
	if (!raw) return {};
	const rawString = typeof raw === 'string' ? raw : (raw as { default?: string })?.default;
	if (typeof rawString !== 'string') return {};

	try {
		const match = rawString.match(/^---\r?\n([\s\S]*?)\r?\n---/);
		if (!match) return {};
		const fm = match[1];
		const data: Record<string, unknown> = {};
		for (const line of fm.split('\n')) {
			const colonIdx = line.indexOf(':');
			if (colonIdx > -1) {
				const key = line.slice(0, colonIdx).trim();
				let value = line.slice(colonIdx + 1).trim();
				if (
					(value.startsWith('"') && value.endsWith('"')) ||
					(value.startsWith("'") && value.endsWith("'"))
				) {
					value = value.substring(1, value.length - 1);
				}
				if (value === 'true') data[key] = true;
				else if (value === 'false') data[key] = false;
				else if (!isNaN(Number(value)) && value !== '') data[key] = Number(value);
				else data[key] = value;
			}
		}
		return data as Partial<DocFrontmatter>;
	} catch (err) {
		console.error('Failed to parse frontmatter', err);
		return {};
	}
}

const cachedPages: Partial<Record<Lang, DocPage[]>> = {};
const cachedSections: Partial<Record<Lang, DocSection[]>> = {};

function parseDocModules(lang: Lang): DocPage[] {
	const cached = cachedPages[lang];
	if (cached) return cached;

	const modules = import.meta.glob('/content/docs/**/*.{md,svx}', {
		eager: true,
		query: '?raw',
		import: 'default'
	}) as Record<string, string>;
	const translations = import.meta.glob('/content/id/docs/**/*.{md,svx}', {
		eager: true,
		query: '?raw',
		import: 'default'
	}) as Record<string, string>;

	const pages: DocPage[] = [];

	for (const [filepath, rawContent] of Object.entries(modules)) {
		const filepathClean = filepath.replace('?raw', '');
		const relative = filepathClean.replace('/content/docs/', '').replace(/\.(md|svx)$/, '');
		const parts = relative.split('/');

		if (parts.length < 2) continue;

		const category = parts[0];
		const slug = relative;
		// English sets the structure; a translation only overrides the fields it has.
		const metadata = {
			...parseFrontmatter(rawContent),
			...(lang === 'id' && parseFrontmatter(translations[toIdPath(filepathClean)]))
		};

		if (metadata.draft) continue;

		const frontmatter: DocFrontmatter = {
			title: metadata.title ?? slugToTitle(parts[parts.length - 1]),
			description: metadata.description,
			section: metadata.section ?? SECTION_LABELS[category] ?? slugToTitle(category),
			order: metadata.order ?? 99
		};

		pages.push({
			slug,
			path: filepathClean,
			category,
			frontmatter
		});
	}

	cachedPages[lang] = pages;
	return pages;
}

export function getDocSections(lang: Lang = 'en'): DocSection[] {
	const cached = cachedSections[lang];
	if (cached) return cached;

	const pages = parseDocModules(lang);
	const sectionMap = new Map<string, DocSection>();

	for (const page of pages) {
		if (!sectionMap.has(page.category)) {
			sectionMap.set(page.category, {
				title: page.frontmatter.section,
				slug: page.category,
				order: SECTION_ORDER[page.category] ?? 99,
				pages: []
			});
		}
		sectionMap.get(page.category)!.pages.push(page);
	}

	const sections = Array.from(sectionMap.values());
	sections.sort((a, b) => a.order - b.order);
	for (const section of sections) {
		section.pages.sort((a, b) => a.frontmatter.order - b.frontmatter.order);
	}

	cachedSections[lang] = sections;
	return sections;
}

export function getAllDocPages(lang: Lang = 'en'): DocPage[] {
	const sections = getDocSections(lang);
	return sections.flatMap((s) => s.pages);
}

export function getDocBySlug(slug: string, lang: Lang = 'en'): DocPage | undefined {
	return getAllDocPages(lang).find((p) => p.slug === slug);
}

export function getDocNavigation(currentSlug: string, lang: Lang = 'en') {
	const allPages = getAllDocPages(lang);
	const idx = allPages.findIndex((p) => p.slug === currentSlug);

	return {
		prev: idx > 0 ? allPages[idx - 1] : undefined,
		next: idx < allPages.length - 1 ? allPages[idx + 1] : undefined
	};
}

export function getFirstDocSlug(): string {
	const pages = getAllDocPages();
	return pages.length > 0 ? pages[0].slug : 'getting-started/installation';
}

const componentModules = import.meta.glob<MDModule>([
	'/content/docs/**/*.{md,svx}',
	'/content/id/docs/**/*.{md,svx}'
]);

export async function getDocComponent(slug: string, lang: Lang = 'en') {
	const page = getDocBySlug(slug);
	if (!page) return null;
	const translated = lang === 'id' && componentModules[toIdPath(page.path)];
	return (await (translated || componentModules[page.path])()).default;
}
