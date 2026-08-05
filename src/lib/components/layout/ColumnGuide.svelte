<div class="pointer-events-none fixed inset-0 z-0 hidden lg:block" aria-hidden="true">
	<div class="mx-auto grid h-full max-w-330 grid-cols-12 px-6">
		{#each Array.from({ length: 12 }, (_, i) => i) as i (i)}
			<span class="border-l border-brand-line {i === 11 ? 'border-r' : ''}"></span>
		{/each}
	</div>
</div>
