<script lang="ts">
	// Lament Android screens rebuilt in HTML from the Flutter code (lament-mobile/lib/screens).
	// 1px here = 1u in the app (screen width / 222); text x0.78 and icons x0.85 like AppTheme.
	import {
		House,
		Compass,
		Library,
		Search,
		Settings,
		Play,
		Pause,
		SkipForward,
		SkipBack,
		Shuffle,
		Repeat,
		ChevronDown,
		ChevronLeft,
		Ellipsis,
		EllipsisVertical,
		Radio,
		Quote,
		ArrowDownUp,
		LayoutGrid,
		Wifi,
		BatteryFull,
		Check
	} from 'lucide-svelte';

	const cv = (n: string, s = 'medium') => `/assets/images/albums/${n}-${s}.jpg`;
	const ph = (n: string) => `/assets/images/artists/${n}-small.jpg`;

	const quick = [
		['Cruel Summer', 'lover'],
		['cardigan', 'folklore'],
		['All Too Well', 'red-tv'],
		['About You', 'being-funny'],
		['Enchanted', 'speak-now-tv'],
		["we can't be friends", 'eternal-sunshine']
	];
	const trending = [
		['Mine', 'speak-now-tv'],
		['bye', 'eternal-sunshine'],
		['exile', 'folklore'],
		['Lover', 'lover']
	];
	const hooks = [
		['Cruel Summer', 'Taylor Swift', 'lover', '#8f4f6e'],
		["we can't be friends", 'Ariana Grande', 'eternal-sunshine', '#4f6277']
	];
	const shelf = [
		['Taylor Swift', 'taylor-swift', 14, '#c9a97a'],
		['Tulus', 'tulus', 9, '#7d9aab'],
		['Adele', 'adele', 7, '#b08b7a'],
		['Mahalini', 'mahalini', 6, '#a87f95']
	];
	const songs = [
		['All Too Well', 'Taylor Swift', 'red-tv', '5:29'],
		['cardigan', 'Taylor Swift', 'folklore', '3:59'],
		['About You', 'The 1975', 'being-funny', '5:26'],
		['Cruel Summer', 'Taylor Swift', 'lover', '2:58'],
		["we can't be friends", 'Ariana Grande', 'eternal-sunshine', '3:48'],
		['Enchanted', 'Taylor Swift', 'speak-now-tv', '5:53'],
		['the 1', 'Taylor Swift', 'folklore', '3:30'],
		['bye', 'Ariana Grande', 'eternal-sunshine', '2:45']
	];
	const folklore = ['the 1', 'cardigan', 'the last great american dynasty', 'exile', 'my tears ricochet', 'mirrorball'];

	const tabs = [
		{ Icon: House, label: 'Home' },
		{ Icon: Compass, label: 'Browse' },
		{ Icon: Library, label: 'Library' }
	];

	let light = $state(false);

	const screens = [
		{ id: 'home', label: 'Home' },
		{ id: 'browse', label: 'Browse' },
		{ id: 'library', label: 'Library' },
		{ id: 'album', label: 'Album' },
		{ id: 'player', label: 'Player' },
		{ id: 'settings', label: 'Settings' }
	];
</script>

{#snippet status(dark = false)}
	<div class="sb" class:wt={dark}>
		<span>9:41</span>
		<span class="sbi"><Wifi size={9} strokeWidth={2.4} /><BatteryFull size={11} strokeWidth={2.2} /></span>
	</div>
{/snippet}

{#snippet mini(title: string, artist: string, img: string, p = 38)}
	<div class="mini">
		<img src={cv(img, 'small')} alt="" class="c30" />
		<div class="grow">
			<div class="b11 w6 one">{title}</div>
			<div class="b95 mu one">{artist}</div>
		</div>
		<Pause size={13} />
		<SkipForward size={13} />
		<div class="pr"><i style="width:{p}%"></i></div>
	</div>
{/snippet}

{#snippet nav(on: number)}
	<div class="navw">
		<div class="pnav">
			{#each tabs as { Icon, label }, i (label)}
				<span class:on={i === on}>
					<Icon size={13} />
					{#if i === on}{label}{/if}
				</span>
			{/each}
		</div>
	</div>
{/snippet}

{#snippet row(title: string, artist: string, img: string, end: string, on = false)}
	<div class="tr">
		<img src={cv(img, 'small')} alt="" class="c30" />
		<div class="grow">
			<div class="b11 w6 one" class:ac={on}>{title}</div>
			<div class="b95 mu one">{artist}</div>
		</div>
		<span class="b95 mu">{end}</span>
	</div>
{/snippet}

<div class="mb-4 flex justify-end">
	<div class="flex shrink-0 rounded-full border border-surface-3 p-1 text-xs">
		<button
			class="rounded-full px-3 py-1 {light ? 'text-text-muted' : 'bg-text-primary text-bg'}"
			onclick={() => (light = false)}>Dark</button
		>
		<button
			class="rounded-full px-3 py-1 {light ? 'bg-text-primary text-bg' : 'text-text-muted'}"
			onclick={() => (light = true)}>Light</button
		>
	</div>
</div>

<div class="scrollbar-hidden -mx-6 flex snap-x gap-6 overflow-x-auto px-6 pb-2">
	{#each screens as s (s.id)}
		<figure class="flex w-[270px] shrink-0 snap-start flex-col gap-3">
			<div class="frame">
				<div class="ph" class:light>
					{#if s.id === 'home'}
						{@render status()}
						<div class="pad rowc"><div class="t19 grow">Selamat malam</div><Settings size={13} /></div>
						<div class="pad">
							<div class="banner">
								<img src={cv('lover')} alt="" />
								<div class="shade"></div>
								<div class="bt">
									<div class="grow">
										<div class="b9 wt8">Lanjutkan</div>
										<div class="b125 w6 wt one">Cruel Summer</div>
										<div class="b95 wt8 one">Taylor Swift · sisa 1:50</div>
									</div>
									<div class="wbtn"><Pause size={13} fill="currentColor" /></div>
								</div>
							</div>
						</div>
						<div class="pad quick">
							{#each quick as [t, a] (t)}
								<div><img src={cv(a, 'small')} alt="" /><span class="b95 w6 two">{t}</span></div>
							{/each}
						</div>
						<div class="pad sub"><span class="s12">Trending minggu ini</span><span class="b95 mu">Lihat semua</span></div>
						<div class="hs">
							{#each trending as [t, a] (t)}
								<div class="tc"><img src={cv(a, 'small')} alt="" /><span class="b9 w6 one">{t}</span></div>
							{/each}
						</div>
						<div class="dock">{@render mini('Cruel Summer', 'Taylor Swift', 'lover')}{@render nav(0)}</div>
					{:else if s.id === 'browse'}
						{@render status()}
						<div class="pad"><div class="field"><Search size={13} class="mu" /><span class="b12 mu">Lagu, artis, atau sepotong lirik</span></div></div>
						<div class="pad chips"><span class="on">Semua</span><span>Lagu</span><span>Artis</span><span>Album</span></div>
						<div class="pad head"><div class="eb">dari sepotong lirik</div><div class="s14">Langsung ke reff</div></div>
						<div class="hs">
							{#each hooks as [t, a, img, k] (t)}
								<div class="hook" style="--k:{k}">
									<Quote size={10} class="wt75" />
									<div class="t125 wt hl">Baris reff yang paling sering diulang</div>
									<div class="rowc g6">
										<img src={cv(img, 'small')} alt="" class="c22" />
										<div class="grow"><div class="b85 w6 wt one">{t}</div><div class="b8 wt75 one">{a}</div></div>
										<div class="pb"><Play size={10} fill="currentColor" /></div>
									</div>
								</div>
							{/each}
						</div>
						<div class="pad head"><div class="eb">paling banyak lagunya</div><div class="sub"><span class="s14">Artis</span><span class="b95 mu">Lihat semua</span></div></div>
						<div class="hs">
							{#each shelf as [n, img, c, k] (n)}
								<div class="art"><div class="ring" style="border-color:{k}"><img src={ph(img as string)} alt="" /></div><span class="b9 w6 one">{n}</span><span class="b8 mu">{c} lagu</span></div>
							{/each}
						</div>
						<div class="dock">{@render mini('Cruel Summer', 'Taylor Swift', 'lover')}{@render nav(1)}</div>
					{:else if s.id === 'library'}
						{@render status()}
						<div class="pad chips"><span class="on">Lagu</span><span>Album</span><span>Artis</span></div>
						<div class="pad rowc mu b95"><ArrowDownUp size={13} /><span class="grow" style="margin-left:4px">Pertama</span><Shuffle size={13} /><span style="width:10px"></span><LayoutGrid size={13} /></div>
						<div class="list">
							{#each songs as [t, a, img, d], i (t)}{@render row(t, a, img, d, i === 3)}{/each}
						</div>
						<div class="dock">{@render mini('Cruel Summer', 'Taylor Swift', 'lover')}{@render nav(2)}</div>
					{:else if s.id === 'album'}
						<div class="tint" style="--k:#7c7a72"></div>
						{@render status()}
						<div class="pad rowc"><ChevronLeft size={13} /><span class="grow"></span><Ellipsis size={13} /></div>
						<div class="cen"><img src={cv('folklore')} alt="" class="acov" /></div>
						<div class="pad"><div class="t16">folklore</div><div class="b10 mu" style="margin-top:2px">Taylor Swift · Album · 16 lagu</div></div>
						<div class="pad rowc"><span class="ghost"><Shuffle size={13} /></span><span class="grow"></span><span class="big s34"><Play size={15} fill="currentColor" /></span></div>
						<div class="list">
							{#each folklore as t, i (t)}
								<div class="trn"><span class="b95 mu num">{i + 1}</span><div class="grow"><div class="b11 w6 one" class:ac={i === 1}>{t}</div><div class="b95 mu one">Taylor Swift</div></div><EllipsisVertical size={13} class="mu" /></div>
							{/each}
						</div>
					{:else if s.id === 'player'}
						<div class="tint" style="--k:#b8708f"></div>
						{@render status()}
						<div class="pad rowc"><ChevronDown size={13} /><span class="grow b11 mu cen one">Dari album Lover</span><Ellipsis size={13} /></div>
						<div class="cen" style="padding:44px 0 46px"><img src={cv('lover')} alt="" class="pcov" /></div>
						<div class="pad rowc"><div class="grow"><div class="t16 one">Cruel Summer</div><div class="b11 mu">Taylor Swift</div></div><Radio size={13} /></div>
						<div class="pad">
							<div class="seek"><i style="width:38%"></i><b style="left:38%"></b></div>
							<div class="rowc b9 mu" style="justify-content:space-between;margin-top:3px"><span>1:08</span><span>2:58</span></div>
						</div>
						<div class="pad rowc ctl">
							<Shuffle size={16} /><SkipBack size={16} /><span class="big s42"><Pause size={20} fill="currentColor" /></span><SkipForward size={16} /><Repeat size={16} />
						</div>
						<div class="lyr"><span class="b9 w6 mu">Lirik</span></div>
					{:else}
						{@render status()}
						<div class="pad rowc"><ChevronLeft size={13} /><span class="t16" style="margin-left:8px">Pengaturan</span></div>
						<div class="set">
							<div class="h">Tampilan</div>
							<div class="seg"><span class:on={light}>Terang</span><span class:on={!light}>Gelap</span><span>Sistem</span></div>
							<div class="r"><span>Gaya player</span><span class="b95 mu">Cover persegi</span></div>
							<div class="r"><span>Ukuran lirik</span><span class="b95 mu">Sedang</span></div>
							<div class="h">Pemutaran</div>
							<div class="r"><span>Putar otomatis lagu serupa</span><span class="sw on"><i></i></span></div>
							<div class="r"><span>Hemat data</span><span class="sw"><i></i></span></div>
							<div class="h">Penyimpanan</div>
							<div class="r"><span>Hapus cache</span><span class="b95 mu">48 MB</span></div>
							<div class="r"><span>Versi</span><span class="b95 mu">1.1.9</span></div>
						</div>
						<div class="toast"><Check size={11} /><span>Cache dihapus</span></div>
					{/if}
				</div>
			</div>
			<figcaption class="text-center text-xs text-text-muted">{s.label}</figcaption>
		</figure>
	{/each}
</div>

<style>
	.frame {
		width: 270px;
		border-radius: 34px;
		padding: 6px;
		background: #050506;
		box-shadow:
			0 0 0 1px rgb(255 255 255 / 0.08),
			0 24px 50px -20px rgb(0 0 0 / 0.6);
	}
	/* 222 x 480 in app units, zoomed to the frame */
	.ph {
		--bg: #0a0a0c;
		--s2: #1e1e24;
		--ink: #f2f0ec;
		--mu: #a5a19b;
		--ac: #d4847a;
		zoom: 1.162;
		position: relative;
		width: 222px;
		height: 480px;
		overflow: hidden;
		border-radius: 24px;
		background: var(--bg);
		color: var(--ink);
		font-family: 'DM Sans', sans-serif;
		line-height: 1.3;
	}
	.ph.light {
		--bg: #f6f4f1;
		--s2: #e3dfd8;
		--ink: #2b2926;
		--mu: #6b6660;
		--ac: #c07168;
	}
	.ph img {
		display: block;
		object-fit: cover;
	}
	.sb {
		position: relative;
		height: 27px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 16px;
		font-size: 8px;
		font-weight: 600;
	}
	.sbi {
		display: flex;
		gap: 4px;
	}
	.pad {
		position: relative;
		padding: 6px 14px;
	}
	.rowc {
		display: flex;
		align-items: center;
	}
	.g6 {
		gap: 6px;
	}
	.grow {
		flex: 1;
		min-width: 0;
	}
	.cen {
		display: flex;
		justify-content: center;
		text-align: center;
		position: relative;
	}
	.one {
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.two {
		display: -webkit-box;
		-webkit-line-clamp: 2;
		line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}
	/* sizes x0.78 (AppTheme.textScale) */
	.t19,
	.t16,
	.t125,
	.s12,
	.s14 {
		font-family: 'Space Grotesk', sans-serif;
		line-height: 1.1;
	}
	.t19 {
		font-size: 14.8px;
		font-weight: 700;
		letter-spacing: -0.01em;
	}
	.t16 {
		font-size: 12.5px;
		font-weight: 700;
	}
	.t125 {
		font-size: 9.75px;
		font-weight: 700;
	}
	.s12 {
		font-size: 9.4px;
		font-weight: 600;
	}
	.s14 {
		font-size: 10.9px;
		font-weight: 600;
	}
	.b12 {
		font-size: 9.4px;
	}
	.b125 {
		font-size: 9.75px;
	}
	.b11 {
		font-size: 8.6px;
	}
	.b10 {
		font-size: 7.8px;
	}
	.b95 {
		font-size: 7.4px;
	}
	.b9 {
		font-size: 7px;
	}
	.b85 {
		font-size: 6.6px;
	}
	.b8 {
		font-size: 6.2px;
	}
	.w6 {
		font-weight: 600;
	}
	.mu,
	:global(.ph .mu) {
		color: var(--mu);
	}
	.ac {
		color: var(--ac);
	}
	.wt {
		color: #fff;
	}
	.wt8 {
		color: rgb(255 255 255 / 0.8);
	}
	.wt75,
	:global(.ph .wt75) {
		color: rgb(255 255 255 / 0.75);
	}
	.c30 {
		width: 30px;
		height: 30px;
		border-radius: 4px;
	}
	.c22 {
		width: 22px;
		height: 22px;
		border-radius: 5px;
	}
	.banner {
		position: relative;
		aspect-ratio: 16 / 9;
		border-radius: 12px;
		overflow: hidden;
	}
	.banner img,
	.shade {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}
	.shade {
		background: linear-gradient(transparent 30%, rgb(0 0 0 / 0.45) 65%, rgb(0 0 0 / 0.85));
	}
	.bt {
		position: absolute;
		inset: auto 10px 10px;
		display: flex;
		align-items: flex-end;
		gap: 8px;
	}
	.wbtn {
		width: 30px;
		height: 30px;
		border-radius: 50%;
		background: #fff;
		color: #1a1214;
		display: grid;
		place-items: center;
	}
	.quick {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 6px;
	}
	.quick div {
		height: 30px;
		display: flex;
		align-items: center;
		gap: 6px;
		padding-right: 6px;
		border-radius: 6px;
		overflow: hidden;
		background: var(--s2);
	}
	.quick img {
		width: 30px;
		height: 30px;
	}
	.sub {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
	}
	.hs {
		display: flex;
		gap: 8px;
		padding: 6px 14px;
		overflow: hidden;
	}
	.tc {
		width: 59px;
		flex-shrink: 0;
		display: flex;
		flex-direction: column;
		gap: 3px;
	}
	.tc img {
		width: 59px;
		height: 59px;
		border-radius: 6px;
	}
	.dock {
		position: absolute;
		inset: auto 0 0;
		padding-top: 18px;
		background: linear-gradient(transparent, var(--bg) 22px);
	}
	.mini {
		position: relative;
		display: flex;
		align-items: center;
		gap: 8px;
		margin: 0 8px 6px;
		padding: 6px;
		border-radius: 12px;
		background: var(--s2);
	}
	.pr {
		position: absolute;
		inset: auto 10px 2px;
		height: 2px;
		border-radius: 2px;
		background: color-mix(in srgb, var(--ink) 15%, transparent);
		overflow: hidden;
	}
	.pr i,
	.seek i {
		display: block;
		height: 100%;
	}
	.pr i {
		background: var(--ac);
	}
	.navw {
		display: flex;
		justify-content: center;
		padding-bottom: 14px;
	}
	.pnav {
		display: flex;
		gap: 4px;
		padding: 5px;
		border-radius: 999px;
		background: var(--s2);
	}
	.pnav span {
		display: flex;
		align-items: center;
		gap: 5px;
		padding: 7px 12px;
		border-radius: 999px;
		color: var(--mu);
		font-size: 7.4px;
	}
	.pnav span.on {
		background: var(--ink);
		color: var(--bg);
	}
	.field {
		display: flex;
		align-items: center;
		gap: 7px;
		padding: 7.5px 11px;
		border-radius: 10px;
		background: var(--s2);
	}
	.chips {
		display: flex;
		gap: 5px;
	}
	.chips span {
		padding: 4px 9px;
		border-radius: 999px;
		background: var(--s2);
		font-size: 7.4px;
	}
	.chips span.on {
		background: var(--ink);
		color: var(--bg);
	}
	.head {
		padding-top: 12px;
	}
	.eb {
		font-size: 6.2px;
		font-weight: 300;
		letter-spacing: 0.15em;
		color: var(--mu);
	}
	.hook {
		width: 150px;
		height: 120px;
		flex-shrink: 0;
		display: flex;
		flex-direction: column;
		gap: 4px;
		padding: 10px;
		border-radius: 14px;
		background: linear-gradient(
			135deg,
			color-mix(in srgb, var(--k) 90%, #000),
			color-mix(in srgb, var(--k) 38%, #000)
		);
	}
	.hl {
		flex: 1;
	}
	.pb {
		width: 22px;
		height: 22px;
		border-radius: 50%;
		background: #fff;
		color: #000;
		display: grid;
		place-items: center;
	}
	.art {
		width: 60px;
		flex-shrink: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
	}
	.ring {
		padding: 2px;
		border: 1.5px solid;
		border-radius: 50%;
		margin-bottom: 4px;
	}
	.ring img {
		width: 53px;
		height: 53px;
		border-radius: 50%;
	}
	.list {
		position: relative;
		padding: 6px 14px;
	}
	.tr {
		height: 40px;
		display: flex;
		align-items: center;
		gap: 8px;
	}
	.tint {
		position: absolute;
		inset: 0;
		background: linear-gradient(color-mix(in srgb, var(--k) 38%, var(--bg)), var(--bg) 75%);
	}
	.acov {
		width: 120px;
		height: 120px;
		margin: 4px 0 10px;
		border-radius: 6px;
		box-shadow: 0 14px 30px -12px rgb(0 0 0 / 0.6);
	}
	.ghost {
		width: 30px;
		height: 30px;
		border-radius: 50%;
		border: 1px solid color-mix(in srgb, var(--ink) 25%, transparent);
		display: grid;
		place-items: center;
	}
	.big {
		border-radius: 50%;
		background: var(--ac);
		color: var(--bg);
		display: grid;
		place-items: center;
	}
	.s34 {
		width: 34px;
		height: 34px;
	}
	.s42 {
		width: 42.5px;
		height: 42.5px;
		color: #f2f0ec;
	}
	.trn {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 6px 0;
	}
	.num {
		width: 14px;
		text-align: center;
	}
	.pcov {
		width: 182px;
		height: 182px;
		border-radius: 10px;
		box-shadow: 0 20px 40px -16px rgb(0 0 0 / 0.7);
	}
	.seek {
		position: relative;
		height: 3px;
		margin-top: 6px;
		border-radius: 3px;
		background: color-mix(in srgb, var(--ink) 18%, transparent);
	}
	.seek i {
		border-radius: 3px;
		background: var(--ink);
	}
	.seek b {
		position: absolute;
		top: -3px;
		width: 9px;
		height: 9px;
		margin-left: -4.5px;
		border-radius: 50%;
		background: var(--ink);
	}
	.ctl {
		justify-content: space-between;
		padding-top: 4px;
	}
	.lyr {
		position: absolute;
		inset: auto 8px 0;
		height: 26px;
		padding: 8px 12px;
		border-radius: 14px 14px 0 0;
		background: color-mix(in srgb, #b8708f 30%, var(--s2));
	}
	.set {
		padding: 0 14px;
	}
	.set .h {
		padding: 12px 0 5px;
		font-size: 7px;
		color: var(--mu);
	}
	.seg {
		display: flex;
		padding: 3px;
		border-radius: 8px;
		background: var(--s2);
		margin-bottom: 4px;
	}
	.seg span {
		flex: 1;
		text-align: center;
		padding: 5px 0;
		border-radius: 6px;
		font-size: 7.4px;
	}
	.seg span.on {
		background: var(--bg);
	}
	.set .r {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 9px 0;
		font-size: 8.6px;
		border-bottom: 1px solid color-mix(in srgb, var(--ink) 7%, transparent);
	}
	.sw {
		width: 24px;
		height: 14px;
		padding: 1.5px;
		border-radius: 999px;
		background: color-mix(in srgb, var(--ink) 25%, transparent);
	}
	.sw.on {
		background: var(--ac);
		display: flex;
		justify-content: flex-end;
	}
	.sw i {
		display: block;
		width: 11px;
		height: 11px;
		border-radius: 50%;
		background: #fff;
	}
	.toast {
		position: absolute;
		inset: auto 10px 40px;
		display: flex;
		align-items: center;
		gap: 6px;
		padding: 9px 11px;
		border-radius: 10px;
		background: var(--ink);
		color: var(--bg);
		font-size: 7.8px;
	}
</style>
