export const colorPalette = [
	{ name: 'Background', hex: '#0a0a0c', colorClass: 'bg-bg' },
	{ name: 'Surface 0', hex: '#101012', colorClass: 'bg-surface-0' },
	{ name: 'Surface 1', hex: '#16161a', colorClass: 'bg-surface-1' },
	{ name: 'Surface 2', hex: '#1e1e24', colorClass: 'bg-surface-2' },
	{ name: 'Accent', hex: '#d4847a', colorClass: 'bg-accent' },
	{ name: 'Secondary', hex: '#c9a97a', colorClass: 'bg-secondary' },
	{ name: 'Success', hex: '#7dab86', colorClass: 'bg-success' },
	{ name: 'Error', hex: '#c4716c', colorClass: 'bg-error' }
];

export const chartData = [40, 70, 45, 90, 65, 85, 120];

export const radiusItems = [
	{ image: '/assets/images/albums/red-tv-small.jpg', label: 'md', roundedClass: 'rounded-md' },
	{ image: '/assets/images/albums/red-tv-small.jpg', label: 'lg', roundedClass: 'rounded-lg' },
	{ image: '/assets/images/albums/red-tv-small.jpg', label: '2xl', roundedClass: 'rounded-2xl' },
	{ image: '/assets/images/albums/red-tv-small.jpg', label: 'full', roundedClass: 'rounded-full' },
	{ image: '/assets/images/albums/lover-small.jpg', label: 'full', roundedClass: 'rounded-full' },
	{ image: '/assets/images/albums/lover-small.jpg', label: '2xl', roundedClass: 'rounded-2xl' },
	{ image: '/assets/images/albums/lover-small.jpg', label: 'lg', roundedClass: 'rounded-lg' },
	{ image: '/assets/images/albums/lover-small.jpg', label: 'md', roundedClass: 'rounded-md' }
];

export const recentTracks = [
	{ title: 'Midnight City', artist: 'M83', time: '4:03' },
	{ title: 'Blinding Lights', artist: 'The Weeknd', time: '3:20' },
	{ title: 'Instant Crush', artist: 'Daft Punk', time: '5:38' },
	{ title: 'Starboy', artist: 'The Weeknd', time: '3:50' }
];

export const artists = [
	{ name: 'Taylor Swift', image: '/assets/images/artists/taylor-swift-small.jpg' },
	{ name: 'Ariana Grande', image: '/assets/images/artists/ariana-grande-small.jpg' },
	{ name: 'Katy Perry', image: '/assets/images/artists/katy-perry-small.jpg' },
	{ name: 'Lana Del Rey', image: '/assets/images/artists/lana-del-rey-small.jpg' },
	{ name: 'Mahalini', image: '/assets/images/artists/mahalini-small.jpg' },
	{ name: 'Nadin Amizah', image: '/assets/images/artists/nadin-amizah-small.jpg' },
	{ name: 'Tulus', image: '/assets/images/artists/tulus-small.jpg' },
	{ name: 'Adele', image: '/assets/images/artists/adele-small.jpg' }
];

export const albums = [
	{ title: "Red (Taylor's Version)", artist: 'Taylor Swift', year: '2021', image: '/assets/images/albums/red-tv-small.jpg' },
	{ title: 'folklore', artist: 'Taylor Swift', year: '2020', image: '/assets/images/albums/folklore-small.jpg' },
	{ title: 'Lover', artist: 'Taylor Swift', year: '2019', image: '/assets/images/albums/lover-small.jpg' },
	{ title: "Speak Now (Taylor's Version)", artist: 'Taylor Swift', year: '2023', image: '/assets/images/albums/speak-now-tv-small.jpg' },
	{ title: 'Being Funny In A Foreign Language', artist: 'The 1975', year: '2022', image: '/assets/images/albums/being-funny-small.jpg' },
	{ title: 'eternal sunshine', artist: 'Ariana Grande', year: '2024', image: '/assets/images/albums/eternal-sunshine-small.jpg' }
];

// Lament Android: same tokens as lament-mobile/lib/core/theme.dart.
export const mobilePalette = {
	dark: [
		{ name: 'Background', hex: '#0a0a0c' },
		{ name: 'Surface', hex: '#16161a' },
		{ name: 'Surface 2', hex: '#1e1e24' },
		{ name: 'Ink', hex: '#f2f0ec' },
		{ name: 'Muted', hex: '#a5a19b' },
		{ name: 'Accent', hex: '#d4847a' }
	],
	light: [
		{ name: 'Background', hex: '#f6f4f1' },
		{ name: 'Surface', hex: '#ece9e4' },
		{ name: 'Surface 2', hex: '#e3dfd8' },
		{ name: 'Ink', hex: '#2b2926' },
		{ name: 'Muted', hex: '#6b6660' },
		{ name: 'Accent', hex: '#c07168' }
	]
};

export const mobileParts = [
	{ name: 'Lanjutkan banner', note: 'Full-width cover of the last song, with the time left and a round play button.' },
	{ name: 'Quick picks', note: 'Two columns of cover + title cards on Surface. A new random set every time the app opens.' },
	{ name: 'Mini player', note: 'Floats above the nav. Cover, title, play and next, with an accent progress line.' },
	{ name: 'Pill nav', note: 'Floating pill with Home, Browse and Library. The active tab turns into an Ink pill with its label.' },
	{ name: 'Cover-tinted pages', note: 'Player, album and artist pages take the dominant color of the cover.' }
];
