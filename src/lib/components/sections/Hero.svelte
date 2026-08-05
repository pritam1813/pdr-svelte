<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Link, type LinkVariant } from '$lib/components/ui';

	export interface HeroAction {
		label: string;
		href: string;
		variant?: LinkVariant;
		target?: string;
		rel?: string;
	}

	export interface HeroSpec {
		label: string;
		value: string;
		hasFootnoteMark?: boolean;
	}

	interface Props {
		microRowLeft?: string;
		microRowRight?: string;
		title?: string;
		description?: string;
		actions?: HeroAction[];
		specs?: HeroSpec[];
		actionsSnippet?: Snippet;
		rightContentSnippet?: Snippet;
		class?: string;
	}

	let {
		microRowLeft = 'Est. India · Working across India, UAE, UK, USA',
		microRowRight = 'Direction 03 / 06 · Precision',
		title = 'We turn complex business information into credible, investor-ready communication.',
		description = 'PDR designs the documents that decide things: pitch decks, information memorandums, annual reports, and the everyday collateral that keeps a growing company looking like the business it actually is.',
		actions = [
			{ label: 'Start a project', href: '#contact', variant: 'primary' },
			{ label: 'See our work', href: '#work', variant: 'default' }
		],
		specs = [
			{ label: 'Founded', value: '3 years ago, growing fast' },
			{ label: 'Markets', value: 'India · UAE · UK · USA' },
			{ label: 'Projects shipped', value: '60 & Counting' },
			{ label: 'First direction', value: '7 working days', hasFootnoteMark: true }
		],
		actionsSnippet,
		rightContentSnippet,
		class: className = ''
	}: Props = $props();

	let containerClass = $derived(
		['scroll-mt-[84px] pb-16 pt-[clamp(48px,8vw,112px)]', className].filter(Boolean).join(' ')
	);
</script>

<section class={containerClass} aria-labelledby={title ? 'hero-title' : undefined}>
	<div class="mx-auto max-w-330 px-6">
		{#if microRowLeft || microRowRight}
			<div
				class="reveal mb-12 flex flex-wrap justify-between gap-2 text-brand-gray"
				style="--d:0ms"
			>
				{#if microRowLeft}
					<p
						class="text-[11px] font-semibold tracking-[0.14em] uppercase before:mr-2.5 before:inline-block before:h-2 before:w-2 before:bg-brand-blue before:content-['']"
					>
						{microRowLeft}
					</p>
				{/if}
				{#if microRowRight}
					<p class="text-[11px] font-semibold tracking-[0.14em] uppercase">
						{microRowRight}
					</p>
				{/if}
			</div>
		{/if}

		{#if title}
			<h1
				id="hero-title"
				class="reveal mb-16 text-[clamp(2rem,1rem+6vw,6rem)] leading-[0.95] font-semibold tracking-[-0.035em]"
				style="--d:60ms"
			>
				{title}
			</h1>
		{/if}

		<div class="grid grid-cols-1 items-start gap-16 min-[901px]:grid-cols-[7fr_5fr]">
			<div>
				{#if description}
					<p
						class="reveal max-w-[54ch] text-[clamp(1.05rem,1.4vw,1.25rem)] leading-normal"
						style="--d:120ms"
					>
						{description}
					</p>
				{/if}

				{#if actionsSnippet}
					<div class="reveal mt-8 flex flex-wrap gap-3" style="--d:180ms">
						{@render actionsSnippet()}
					</div>
				{:else if actions && actions.length > 0}
					<div class="reveal mt-8 flex flex-wrap gap-3" style="--d:180ms">
						{#each actions as action (action.label)}
							<Link
								variant={action.variant ?? 'default'}
								href={action.href}
								target={action.target}
								rel={action.rel}
							>
								{action.label}
							</Link>
						{/each}
					</div>
				{/if}
			</div>

			{#if rightContentSnippet}
				<div class="reveal max-[900px]:max-w-140" style="--d:240ms">
					{@render rightContentSnippet()}
				</div>
			{:else if specs && specs.length > 0}
				<div class="reveal max-[900px]:max-w-140" style="--d:240ms">
					<dl class="border-t-2 border-brand-black">
						{#each specs as spec (spec.label)}
							<div
								class="flex items-baseline justify-between gap-4 border-b border-brand-line py-3.5"
							>
								<dt class="text-[11px] font-semibold tracking-[0.14em] text-brand-gray uppercase">
									{spec.label}
								</dt>
								<dd class="text-right text-[15px] font-semibold">
									{spec.value}{#if spec.hasFootnoteMark}<span
											class="ml-0.5 font-bold text-brand-blue">*</span
										>{/if}
								</dd>
							</div>
						{/each}
					</dl>
				</div>
			{/if}
		</div>
	</div>
</section>
