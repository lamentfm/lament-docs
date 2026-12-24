import type { Handle } from '@sveltejs/kit';
import { langOf } from '$lib/i18n';

export const handle: Handle = ({ event, resolve }) =>
	resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', langOf(event.url.pathname))
	});
