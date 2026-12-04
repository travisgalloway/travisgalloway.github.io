# AGENTS.md

Guidance for coding agents working in this repository (`CLAUDE.md` symlinks here).

## Commands

- **Dev server:** `pnpm dev` (`localhost:4321`)
- **Build:** `pnpm build` (outputs static site to `dist/`)
- **Preview:** `pnpm preview`
- **Type & template check:** `pnpm check` (`astro check`)
- **Lint:** `pnpm lint` (`eslint .`)
- **Format / check:** `pnpm format` / `pnpm format:check` (`prettier`)
- **Package scan:** `pnpm audit` (`pnpm audit --audit-level=moderate`)
- **Photo manifest:** `pnpm photos` (`scripts/process-photos.mjs` — regenerates `src/data/photo-manifest.json` from `public/images/travels/`)

`postinstall` copies `countries-110m.json` (`world-atlas`) and `states-10m.json` (`us-atlas`) from `node_modules` into `public/data/`. Run `pnpm install` after a fresh clone before `pnpm dev` or those globe layers will 404. No test framework is configured.

## Hard Boundaries

- **Complete E2E slices only:** Do not leave stubs, TODOs, dead UI controls, or half-wired paths.
- **Minimal diff:** Implement only what is needed. Avoid speculative abstractions, unrelated refactors, or extra files.
- **Follow repo norms:** Match neighboring component patterns, CSS custom properties, and conventions.

## Architecture

Astro 7 static site with Svelte 5 components, deployed to GitHub Pages (`site: 'https://travisgalloway.com'` in `astro.config.mjs` with `svelte()` and `sitemap()`).

### Pages & Layouts

- `src/pages/index.astro` — Only page; composes every section component in order.
- `src/layouts/Base.astro` — HTML shell: SEO/OG/Twitter meta, Schema.org Person JSON-LD, global CSS import, and an inline pre-paint script reading `localStorage.theme` to set `data-theme` on `<html>` without FOUC.

### Components (`src/components/`)

- **Static HTML (no client directive):** `About`, `Experience`, `Education`, `Projects`, `Contact`.
- **Hydrated (`client:load`):** `Nav` (scroll-aware nav + theme cycler), `Hero` (editorial intro + portrait lightbox), `PhotoRibbon` (full-bleed travel photo section dividers + lightbox), `Globe` (interactive D3 canvas).
- **Supporting:** `Lightbox.svelte` (modal used by `Hero` and `Globe`; "View on Globe" dispatches `globe:zoom` CustomEvent to `Globe`) and `GlobeStage.astro` (2-column `1fr auto` grid with `About` + `Globe`; collapses to 1 column below `900px`). Astro wraps hydrated Svelte components in `<astro-island>` (`display: contents`).

### The Globe

`Globe.svelte` renders a D3 orthographic-projection globe to `<canvas>` (`d3-geo`, `d3-drag`, `d3-interpolate`, `d3-timer`, `d3-selection`, `topojson-client`). Supports drag-to-rotate (3px threshold), wheel/pinch zoom, click-to-zoom, hover tooltips, and `Escape` to zoom out. D3 rotation convention: `[longitude, -latitude, 0]` centers a point.

- `src/lib/globe-locations.ts` — `stateHighlights`, `visitedCountries`, `sectionRotations`, `getAllPins()`, `getPhotoPins(manifest)`.
- `public/data/` — Runtime-fetched `countries-110m.json`, `states-10m.json` (both copied by `postinstall`), `intl-provinces.json`, and `earth-texture.jpg` (checked in).

### Content Model & Photo Pipeline

Section content (work history, education, projects, contact/nav links) lives as hardcoded arrays inside each Svelte component. Exceptions: `src/lib/globe-locations.ts` and `src/data/photo-manifest.json`.

`pnpm photos` (`scripts/process-photos.mjs`) reads `public/images/travels/`, generates thumbnails into `travels/thumbs/` via `sharp`, extracts GPS EXIF via `exifr`, matches coordinates to known cities (haversine, 500 km threshold), and writes `src/data/photo-manifest.json`. Add photos → run `pnpm photos` → commit the regenerated manifest.

### Design System

`src/styles/global.css` defines `:root` custom properties:

- Colors: `--c-bg`, `--c-surface`, `--c-text`, `--c-text-muted`, `--c-accent`, `--c-border`, `--c-border-light`, pin colors (`--c-pin-work/-education/-travel/-photo/-lived/-visited`), `--c-country-visited`.
- Fonts: `--font-body` (`Inter`), `--font-display` (`Space Grotesk`).
- Spacing & widths: `--space-xs` (`0.5rem`) to `--space-xl` (`6rem`); `--max-w: 680px`, `--max-w-wide: 1200px`.

Three-state theming (system / light / dark): default follows `@media (prefers-color-scheme: dark)` via `:root:not([data-theme="light"])`; explicit choice sets `:root[data-theme="dark"]` / `[data-theme="light"]`. `prefers-reduced-motion` disables animations.

## Deployment

`.github/workflows/deploy.yml` builds with Node 24 + `pnpm` (`--frozen-lockfile`, `pnpm run build`) and deploys `dist/` to GitHub Pages via `actions/deploy-pages@v4` on push to `main` or `workflow_dispatch`.
