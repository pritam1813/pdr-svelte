# Agent Instructions

## Package Manager

**Always use `bun` instead of `npm`, `yarn`, or `pnpm` for all package management and script execution.**

```bash
# Install dependencies
bun install

# Add a package
bun add <package>
bun add -d <package>   # dev dependency

# Run scripts
bun run dev
bun run build
bun run check
```

## Project Info

- **Framework**: SvelteKit (Svelte 5 runes mode)
- **Styling**: TailwindCSS v4
- **Adapter**: `@sveltejs/adapter-static` (for GitHub Pages)
- **Lock file**: `bun.lock` — do not generate or commit `package-lock.json` or `yarn.lock`
