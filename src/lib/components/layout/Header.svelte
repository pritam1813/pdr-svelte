<script lang="ts">
	import { resolve } from '$app/paths';
	import logo from '$lib/assets/logo.svg';
</script>

<header class="sticky top-0 z-200 border-b border-brand-line bg-brand-white">
	<div
		class="mx-auto flex h-16 max-w-330 items-center justify-between gap-6 px-6
		       max-[900px]:h-auto max-[900px]:flex-wrap max-[900px]:py-3"
	>
		<a
			class="text-[19px] leading-none font-bold tracking-[-0.02em] no-underline"
			href={resolve('/')}
			aria-label="PDR, back to top"
		>
			<img src={logo} alt="PDR Logo" class="h-12.5 w-auto" />
		</a>

		<nav
			class="max-[900px]:order-3 max-[900px]:w-full max-[900px]:border-t max-[900px]:border-brand-line max-[900px]:pt-3"
			aria-label="Primary"
		>
			<ul
				class="flex items-center gap-6 max-[900px]:flex-wrap max-[900px]:gap-x-4.5 max-[900px]:gap-y-2.5"
			>
				<li>
					<a
						href="#practice"
						class="text-[11px] font-semibold tracking-[0.14em] uppercase no-underline hover:text-brand-blue"
						>Practice</a
					>
				</li>
				<li>
					<a
						href="#work"
						class="text-[11px] font-semibold tracking-[0.14em] uppercase no-underline hover:text-brand-blue"
						>Work</a
					>
				</li>
				<li>
					<a
						href="#method"
						class="text-[11px] font-semibold tracking-[0.14em] uppercase no-underline hover:text-brand-blue"
						>Method</a
					>
				</li>
				<li>
					<a
						href="#figures"
						class="text-[11px] font-semibold tracking-[0.14em] uppercase no-underline hover:text-brand-blue"
						>Figures</a
					>
				</li>
				<li>
					<a
						href="#contact"
						class="text-[11px] font-semibold tracking-[0.14em] uppercase no-underline hover:text-brand-blue"
						>Contact</a
					>
				</li>
			</ul>
		</nav>

		<a
			href={resolve('/')}
			class="border-l border-brand-line pl-6 text-[11px] font-semibold tracking-[0.14em]
			       whitespace-nowrap text-brand-gray uppercase no-underline
			       before:mr-2.5 before:inline-block before:h-2 before:w-2
			       before:bg-brand-blue before:content-['']
			       hover:text-brand-black"
		>
			All six directions
		</a>
	</div>
</header>
