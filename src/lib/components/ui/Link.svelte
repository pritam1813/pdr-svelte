<script lang="ts">
	import { resolve } from '$app/paths';
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes } from 'svelte/elements';

	export type LinkVariant = 'primary' | 'default' | 'invert' | 'direction' | 'nav' | 'text';

	interface Props extends HTMLAnchorAttributes {
		variant?: LinkVariant;
		href?: string;
		children?: Snippet;
		class?: string;
	}

	let {
		variant = 'default',
		href = '#',
		children,
		class: className = '',
		...restProps
	}: Props = $props();

	const variantClasses: Record<LinkVariant, string> = {
		primary:
			'inline-flex h-12 items-center justify-center gap-2.5 border border-brand-blue bg-brand-blue px-[22px] text-[11px] font-semibold tracking-[0.14em] uppercase text-brand-white no-underline transition-none hover:border-brand-black hover:bg-brand-black hover:text-brand-white cursor-pointer',
		default:
			'inline-flex h-12 items-center justify-center gap-2.5 border border-brand-black bg-brand-white px-[22px] text-[11px] font-semibold tracking-[0.14em] uppercase text-brand-black no-underline transition-none hover:bg-brand-black hover:text-brand-white cursor-pointer',
		invert:
			'inline-flex h-12 items-center justify-center gap-2.5 border border-brand-white bg-brand-white px-[22px] text-[11px] font-semibold tracking-[0.14em] uppercase text-brand-black no-underline transition-none hover:border-brand-blue hover:bg-brand-blue hover:text-brand-white cursor-pointer',
		direction:
			"border-l border-brand-line pl-6 text-[11px] font-semibold tracking-[0.14em] uppercase text-brand-gray no-underline whitespace-nowrap before:mr-2.5 before:inline-block before:h-2 before:w-2 before:bg-brand-blue before:content-[''] hover:text-brand-black",
		nav: 'text-[11px] font-semibold tracking-[0.14em] uppercase text-brand-black no-underline hover:text-brand-blue',
		text: 'font-semibold text-brand-blue no-underline hover:underline'
	};

	let combinedClass = $derived([variantClasses[variant], className].filter(Boolean).join(' '));
</script>

<a href={resolve(href as Parameters<typeof resolve>[0])} class={combinedClass} {...restProps}>
	{#if children}
		{@render children()}
	{/if}
</a>
