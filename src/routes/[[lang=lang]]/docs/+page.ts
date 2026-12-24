import { redirect } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import { localize } from '$lib/i18n';
import { getFirstDocSlug } from '$lib/content/docs';

export const load: PageLoad = ({ params }) => {
	throw redirect(307, localize(`/docs/${getFirstDocSlug()}`, params.lang ?? 'en'));
};
