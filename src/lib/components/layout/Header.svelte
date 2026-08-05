<script lang="ts">
	import { resolve } from '$app/paths';
	import logo from '$lib/assets/logo.svg';
	import { slide } from 'svelte/transition';

	let isMenuOpen = $state(false);

	function toggleMenu() {
		isMenuOpen = !isMenuOpen;
	}

	function closeMenu() {
		isMenuOpen = false;
	}
</script>

<header class="relative top-0 z-200 border-b border-brand-line bg-brand-white">
	<div
		class="mx-auto flex h-16 max-w-330 items-center justify-between gap-6 px-6
		       max-[900px]:h-auto max-[900px]:flex-wrap max-[900px]:py-3"
	>
		<a
			class="text-[19px] leading-none font-bold tracking-[-0.02em] no-underline"
			href={resolve('/')}
			aria-label="PDR home"
			onclick={closeMenu}
		>
			<img src={logo} alt="PDR Logo" class="h-12.5 w-auto" />
		</a>

		<!-- Mobile Hamburger Toggle Button -->
		<button
			type="button"
			class="hidden items-center justify-center p-2 text-brand-black focus-visible:outline-2 focus-visible:outline-brand-blue max-[900px]:flex"
			aria-expanded={isMenuOpen}
			aria-label="Toggle navigation menu"
			onclick={toggleMenu}
		>
			{#if isMenuOpen}
				<!-- Close Icon (X) -->
				<svg
					class="h-6 w-6"
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
					xmlns="http://www.w3.org/2000/svg"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M6 18L18 6M6 6l12 12"
					/>
				</svg>
			{:else}
				<!-- Hamburger Icon -->
				<svg
					class="h-6 w-6"
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
					xmlns="http://www.w3.org/2000/svg"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M4 6h16M4 12h16M4 18h16"
					/>
				</svg>
			{/if}
		</button>

		<!-- Desktop Navigation -->
		<nav class="max-[900px]:hidden" aria-label="Primary">
			<ul class="flex items-center gap-6">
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

		<!-- Desktop "All six directions" link -->
		<a
			href={resolve('/')}
			class="border-l border-brand-line pl-6 text-[11px] font-semibold tracking-[0.14em]
			       whitespace-nowrap text-brand-gray uppercase no-underline
			       before:mr-2.5 before:inline-block before:h-2 before:w-2
			       before:bg-brand-blue before:content-['']
			       hover:text-brand-black max-[900px]:hidden"
		>
			All six directions
		</a>

		<!-- Mobile Navigation Overlay Container with Slide Transition -->
		{#if isMenuOpen}
			<div
				transition:slide={{ duration: 250 }}
				class="absolute top-full right-0 left-0 z-50 border-b border-brand-line bg-brand-white px-6 py-4 shadow-lg min-[901px]:hidden"
			>
				<nav aria-label="Primary Mobile">
					<ul class="flex flex-col gap-3">
						<li>
							<a
								href="#practice"
								class="text-[11px] font-semibold tracking-[0.14em] uppercase no-underline hover:text-brand-blue"
								onclick={closeMenu}>Practice</a
							>
						</li>
						<li>
							<a
								href="#work"
								class="text-[11px] font-semibold tracking-[0.14em] uppercase no-underline hover:text-brand-blue"
								onclick={closeMenu}>Work</a
							>
						</li>
						<li>
							<a
								href="#method"
								class="text-[11px] font-semibold tracking-[0.14em] uppercase no-underline hover:text-brand-blue"
								onclick={closeMenu}>Method</a
							>
						</li>
						<li>
							<a
								href="#figures"
								class="text-[11px] font-semibold tracking-[0.14em] uppercase no-underline hover:text-brand-blue"
								onclick={closeMenu}>Figures</a
							>
						</li>
						<li>
							<a
								href="#contact"
								class="text-[11px] font-semibold tracking-[0.14em] uppercase no-underline hover:text-brand-blue"
								onclick={closeMenu}>Contact</a
							>
						</li>
						<li class="mt-1 border-t border-brand-line pt-3">
							<a
								href={resolve('/')}
								class="text-[11px] font-semibold tracking-[0.14em]
								       whitespace-nowrap text-brand-gray uppercase no-underline
								       before:mr-2.5 before:inline-block before:h-2 before:w-2
								       before:bg-brand-blue before:content-['']
								       hover:text-brand-black"
								onclick={closeMenu}
							>
								All six directions
							</a>
						</li>
					</ul>
				</nav>
			</div>
		{/if}
	</div>
</header>
