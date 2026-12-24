import { redirect } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import { localize } from '$lib/i18n';
import { getFirstApiSlug } from '$lib/content/api';

export const load: PageLoad = ({ params }) => {
	throw redirect(307, localize(`/api/${getFirstApiSlug()}`, params.lang ?? 'en'));
};
