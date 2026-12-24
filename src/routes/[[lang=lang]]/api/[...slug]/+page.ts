import { error, redirect } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import { localize } from '$lib/i18n';
import { getApiBySlug, getAllApiPages, getApiNavigation, getApiComponent, getFirstApiSlug } from '$lib/content/api';

export const load: PageLoad = async ({ params }) => {
	const { slug } = params;
	const lang = params.lang ?? 'en';

	if (!slug) {
		throw redirect(302, localize(`/api/${getFirstApiSlug()}`, lang));
	}

	const doc = getApiBySlug(slug, lang);

	if (!doc) {
		throw error(404, `API documentation "${slug}" not found`);
	}

	const allPages = getAllApiPages(lang);
	const { prev, next } = getApiNavigation(slug, lang);

	const component = await getApiComponent(slug, lang);

	return {
		component,
		frontmatter: doc.frontmatter,
		slug: doc.slug,
		allPages,
		prev,
		next
	};
};
