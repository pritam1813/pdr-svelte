<script lang="ts">
	import { Link } from '$lib/components/ui';

	interface Props {
		index: string;
		title: string;
		lead: string;
		href: string;
		linkLabel: string;
	}

	let { index, title, lead, href, linkLabel }: Props = $props();

	let visible = $state(false);
	let sectionEl: HTMLElement | undefined = $state();

	$effect(() => {
		if (!sectionEl) return;

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					visible = true;
					observer.disconnect();
				}
			},
			{ threshold: 0.15 }
		);

		observer.observe(sectionEl);

		return () => observer.disconnect();
	});
</script>

<section class="py-4" bind:this={sectionEl}>
	<div class="mx-auto max-w-330 px-6">
		<div
			class="mb-12 flex items-baseline justify-between gap-4 border-t-2 border-black pt-4 transition-all duration-400 ease-out {visible
				? 'translate-y-0 opacity-100'
				: '-translate-y-2.5 opacity-0'}"
		>
			<h2 class="text-[13px] font-bold tracking-[0.14em] uppercase">
				<span class="mr-2.5 text-brand-blue">{index}</span>{title}
			</h2>
		</div>

		<div
			class="mb-8 flex flex-wrap items-center justify-between gap-6 transition-all delay-80 duration-500 ease-out md:mb-12 {visible
				? 'translate-y-0 opacity-100'
				: 'translate-y-4 opacity-0'}"
		>
			<p
				class="max-w-[30em] text-[clamp(1.25rem,2vw,1.65rem)] leading-[1.4] font-medium tracking-[-0.01em] transition-opacity delay-120 duration-400 {visible
					? 'opacity-100'
					: 'opacity-0'}"
			>
				{lead}
			</p>

			<div
				class="transition-all delay-200 duration-400 ease-out {visible
					? 'translate-y-0 opacity-100'
					: 'translate-y-2.5 opacity-0'}"
			>
				<Link variant="default" {href}>{linkLabel}</Link>
			</div>
		</div>
	</div>
</section>
