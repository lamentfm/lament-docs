<script lang="ts">
	// Placeholder lines, never real lyrics. Steps every 2.5 s and only while on screen.
	const lines = [
		'Baris yang sedang dinyanyikan tampil penuh',
		'Baris lain meredup di sekitarnya',
		'Lirik bergulir mengikuti lagu',
		'Ketuk satu baris untuk lompat ke sana',
		'Ukuran lirik bisa kecil, sedang, atau besar',
		'Lirik tersimpan setelah dibuka',
		'Jadi tetap tampil tanpa koneksi',
		'Lalu kembali ke baris pertama'
	];

	let active = $state(0);
	let box: HTMLElement;

	$effect(() => {
		let timer: ReturnType<typeof setInterval> | undefined;
		const io = new IntersectionObserver(([e]) => {
			clearInterval(timer);
			if (e.isIntersecting) timer = setInterval(() => (active = (active + 1) % lines.length), 2500);
		});
		io.observe(box);
		return () => {
			io.disconnect();
			clearInterval(timer);
		};
	});

	$effect(() => {
		const el = box.children[active] as HTMLElement;
		box.scrollTo({ top: el.offsetTop - box.clientHeight / 2.5 + el.clientHeight / 2, behavior: 'smooth' });
	});
</script>

<div class="relative h-100 w-full overflow-hidden rounded-2xl border border-surface-2 bg-surface-0">
	<div
		class="pointer-events-none absolute inset-x-0 top-0 z-10 h-32 bg-linear-to-b from-surface-0 to-transparent"
	></div>
	<div
		class="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-linear-to-t from-surface-0 to-transparent"
	></div>
	<div bind:this={box} class="scrollbar-hidden flex h-full flex-col gap-10 overflow-hidden px-8 pt-37.5 pb-75 md:gap-14">
		{#each lines as line, i (line)}
			<p class="line mx-auto max-w-[80%] text-center text-balance" class:on={i === active}>{line}</p>
		{/each}
	</div>
</div>

<style>
	.line {
		font-size: 1.5rem;
		font-weight: 800;
		line-height: 1.2;
		letter-spacing: -0.02em;
		color: var(--color-text-muted);
		opacity: 0.35;
		transition:
			opacity 0.5s,
			color 0.5s;
	}
	.line.on {
		color: var(--color-text-primary);
		opacity: 1;
	}
	@media (min-width: 768px) {
		.line {
			font-size: 2.5rem;
		}
	}
</style>
