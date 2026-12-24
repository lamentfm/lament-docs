import { error, redirect } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import { localize } from '$lib/i18n';
import { getDocBySlug, getDocComponent, getDocSections, getDocNavigation, getFirstDocSlug } from '$lib/content/docs';

export const load: PageLoad = async ({ params }) => {
	const { slug } = params;
	const lang = params.lang ?? 'en';

	if (!slug) {
		throw redirect(302, localize(`/docs/${getFirstDocSlug()}`, lang));
	}

	const doc = getDocBySlug(slug, lang);

	if (!doc) {
		throw error(404, `Documentation page "${slug}" not found`);
	}

	const component = await getDocComponent(slug, lang);
	const sections = getDocSections(lang);
	const { prev, next } = getDocNavigation(slug, lang);

	return {
		component,
		frontmatter: doc.frontmatter,
		slug: doc.slug,
		category: doc.category,
		sections,
		prev,
		next
	};
};
