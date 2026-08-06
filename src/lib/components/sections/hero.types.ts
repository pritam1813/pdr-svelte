import type { LinkVariant } from '$lib/components/ui';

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
