<script lang="ts">
	import type { MarqueeProps } from './marquee.types.js';

	let {
		items = ['Brand', 'Web', 'Product', 'Packaging', 'Campaign', 'Reports'],
		repeatCount = 3,
		duration = '30s',
		variant = 'coral',
		class: className = ''
	}: MarqueeProps = $props();

	let text = $derived(Array(repeatCount).fill(items.join(' · ')).join(' · ') + ' ·');

	let variantClasses = $derived(
		variant === 'lime' ? 'bg-brand-lime text-brand-black' : 'bg-brand-coral text-brand-black'
	);

	let containerClass = $derived(
		[
			'marquee overflow-hidden border-y border-brand-black mb-12 md:mb-16',
			variantClasses,
			className
		]
			.filter(Boolean)
			.join(' ')
	);
</script>

<div class={containerClass} aria-hidden="true">
	<div class="mtrack animate-marquee flex w-max" style="--marquee-duration: {duration}">
		<span
			class="shrink-0 py-[0.85rem] pr-[0.5em] font-sans text-[clamp(1.25rem,2.5vw,2rem)] leading-[1.1] font-bold tracking-[0.02em] whitespace-nowrap uppercase"
		>
			{text}
		</span>
		<span
			aria-hidden="true"
			class="shrink-0 py-[0.85rem] pr-[0.5em] font-sans text-[clamp(1.25rem,2.5vw,2rem)] leading-[1.1] font-bold tracking-[0.02em] whitespace-nowrap uppercase"
		>
			{text}
		</span>
	</div>
</div>

<style>
	@keyframes marq {
		to {
			transform: translateX(-50%);
		}
	}

	@media (prefers-reduced-motion: no-preference) {
		.animate-marquee {
			animation: marq var(--marquee-duration, 30s) linear infinite;
		}
	}
</style>
