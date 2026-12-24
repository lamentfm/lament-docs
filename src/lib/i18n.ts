import { page } from '$app/state';
import type { Lang } from '$lib/types/docs';

// Keyed by the English text, so a string without a translation simply stays English.
const id: Record<string, string> = {
	// Header, menus, search
	'Open navigation': 'Buka menu',
	'Close navigation': 'Tutup menu',
	'Toggle theme': 'Ganti tema',
	'Switch to light mode': 'Ganti ke light mode',
	'Switch to dark mode': 'Ganti ke dark mode',
	'Search docs...': 'Cari di docs...',
	'Search documentation': 'Cari di docs',
	'Search documentation...': 'Cari di docs...',
	'No results found for': 'Tidak ada hasil untuk',

	// Docs and API pages
	'On this page': 'Di halaman ini',
	Previous: 'Sebelumnya',
	Next: 'Selanjutnya',
	'Copy endpoint': 'Copy endpoint',
	'Copy code': 'Copy kode',
	'Requires authentication': 'Butuh API key',
	Note: 'Catatan',
	Tip: 'Tips',
	Important: 'Penting',
	Warning: 'Peringatan',
	Caution: 'Hati-hati',
	Version: 'Versi',
	'What changed in each Lament release, across the web, the API, the scraper and the Android app.':
		'Apa saja yang berubah di tiap rilis Lament, dari web, API, scraper, sampai aplikasi Android.',
	'No log for this version.': 'Belum ada catatan untuk versi ini.',
	'Page not found': 'Halaman tidak ditemukan',
	'The page': 'Halaman',
	'does not exist.': 'tidak ada.',

	// Home page
	'Music streaming infrastructure and discovery platform':
		'Platform streaming musik, dari scraper sampai player',
	'Music streaming infrastructure and discovery platform. Edge-deployed API, HLS audio streaming, and multi-repo system.':
		'Dokumentasi Lament, platform streaming musik dengan API di edge, audio HLS, dan sistem multi-repo.',
	'Multi repository music discovery platform powered by Bun, featuring automated metadata ingestion from YouTube, Last.fm, and Deezer, HLS audio streaming, a dual authenticated Edge API, and a SvelteKit frontend.':
		'Platform streaming musik multi-repo yang jalan di atas Bun. Metadata diambil otomatis dari YouTube, Last.fm, dan Deezer, audionya di-stream pakai HLS, API-nya ada di edge dengan dua lapis authentication, dan frontend-nya pakai SvelteKit.',

	// Design page
	'A comprehensive guide to the colors, typography, components, and visual tokens that power the Lament ecosystem.':
		'Semua warna, typography, komponen, dan design token yang dipakai di Lament.',
	'Music is the universal language of mankind. Discover new tracks, follow your favorite':
		'Musik itu bahasa universal. Temukan lagu baru, follow',
	artists: 'artis favoritmu',
	', and curate the perfect playlist.': ', dan bikin playlist versimu sendiri.',
	'Learn more about Lament': 'Kenalan lebih jauh dengan Lament',
	'Recently Played': 'Terakhir Diputar',
	'View All': 'Lihat Semua',
	'M T W T F S S': 'S S R K J S M',
	'New Release': 'Rilis Baru',
	'Search tracks...': 'Cari lagu...',
	'Download tracks automatically.': 'Download lagu otomatis.',
	'Albums for you': 'Album untukmu',
	'titles, line-height 1.1': 'judul, line-height 1.1',
	'section headers': 'judul section',
	'400 to 500 · body, line-height 1.3': '400 sampai 500 · isi, line-height 1.3',
	'= screen width / 222. Every size is written in u, so the layout keeps its proportions on any phone.':
		'= lebar layar / 222. Semua ukuran ditulis dalam u, jadi proporsi layout sama di HP apa pun.',
	'Text is scaled by 0.78 and icons by 0.85 to land at real app sizes.':
		'Teks dikali 0.78 dan ikon 0.85 supaya ukurannya pas di aplikasi.',
	'Full-width cover of the last song, with the time left and a round play button.':
		'Cover lagu terakhir selebar layar, dengan sisa waktu dan tombol play bulat.',
	'Two columns of cover + title cards on Surface. A new random set every time the app opens.':
		'Card cover + judul dalam dua kolom di atas Surface. Isinya diacak lagi tiap aplikasi dibuka.',
	'Floats above the nav. Cover, title, play and next, with an accent progress line.':
		'Melayang di atas nav. Isinya cover, judul, play, dan next, dengan garis progress warna accent.',
	'Floating pill with Home, Browse and Library. The active tab turns into an Ink pill with its label.':
		'Pill melayang berisi Home, Browse, dan Library. Tab yang aktif jadi pill warna Ink dengan labelnya.',
	'Player, album and artist pages take the dominant color of the cover.':
		'Halaman player, album, dan artis ikut warna dominan cover-nya.'
};

/** English lives at /path, Indonesian at /id/path. */
export function langOf(pathname: string): Lang {
	return /^\/id(\/|$)/.test(pathname) ? 'id' : 'en';
}

/** The same path in the given language. */
export function localize(path: string, lang: Lang): string {
	const bare = path.replace(/^\/id(?=\/|$)/, '') || '/';
	if (lang === 'en') return bare;
	return bare === '/' ? '/id' : `/id${bare}`;
}

/** An English path in the language of the current page. */
export function href(path: string): string {
	return localize(path, langOf(page.url.pathname));
}

/** True when the current page is at, or under, an English path. */
export function isActive(path: string): boolean {
	const current = localize(page.url.pathname, 'en');
	return current === path || (path !== '/' && current.startsWith(`${path}/`));
}

export function t(text: string): string {
	return langOf(page.url.pathname) === 'id' ? (id[text] ?? text) : text;
}

/** Path of the Indonesian version of a content file. */
export function toIdPath(path: string): string {
	return path.replace('/content/', '/content/id/');
}
