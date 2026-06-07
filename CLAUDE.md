# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # start Vite dev server (http://localhost:5173)
npm run build    # production build to dist/
```

No test runner or linter is configured.

## Architecture

This is a React + Vite + TypeScript portfolio site with two distinct visual experiences connected by animated ink-blot transitions.

### App shell (`src/app/App.tsx`)

The app boots into a **Preloader** (`src/app/components/preloader.tsx`) that plays an 8-second animated SVG signature with a live progress counter. On completion it fades out and hands control to the router. The `BrowserRouter` then drives two routes:

- `/` → `PortfolioHome`
- `/playground` → `Playground`

Navigating from Home to Playground triggers a gooey ink-blot expansion (CSS `filter: url(#goo)` + SVG feColorMatrix) that fills the screen, then the Playground page reverses the blob to reveal the workbench. Both pages share the same SVG `<filter id="goo">` pattern injected inline.

### PortfolioHome (`src/app/components/PortfolioHome.tsx`)

A fixed 1920×1080 canvas scaled to fit the viewport (`transform: scale()`). Uses two custom effects:
- **Parallax**: elements with `data-px` attributes shift proportionally to mouse position.
- **Ink transition**: clicking "PLAYGROUND" animates `--ix`/`--iy` CSS custom properties and the `.ph-ink .wrap` element to trigger a page-covering blob.

Styles live in `src/styles/portfolio-home.css`.

### Playground / Workbench (`src/app/stamps/Workbench.tsx`)

An interactive physics-based stamp collector. Six project "stamps" (`REGISTRY` in `workbench-data.ts`) are scattered on a canvas; users can drag them or click to select and inspect. Layout uses a `requestAnimationFrame` loop with `lerp()` for smooth position/scale/rotation. Stamps have a `PhysState` per entry tracked in a `useRef` map. Selecting a stamp centers it at full size; deselecting restores its last dragged position.

The stamp visual is built from:
- `stamp-motifs.ts` — generates inline SVG strings for each stamp's art motif and postmark overlay
- `workbench-data.ts` — defines the `StampEntry` data structure with palette, face, and dossier fields

The `TweaksPanel` (`tweaks-panel.tsx`) is a draggable floating control panel (fixed, bottom-right) with sliders, toggles, and color chip controls. It injects its own CSS string via a `<style>` tag.

### Styling approach

- **Global styles**: `src/styles/index.css` imports `fonts.css`, `tailwind.css`, and `theme.css`
- **Component styles**: each major view has a dedicated CSS file (`portfolio-home.css`, `playground.css`, `projects-workbench.css`) imported directly in the component
- **Tailwind v4** via `@tailwindcss/vite` — used in the Preloader component; other views use bespoke CSS
- **Theme tokens**: `theme.css` defines CSS custom properties for colors/radii mapped into Tailwind via `@theme inline`
- **`@` alias**: `@/` resolves to `src/`

### Vite config notes

- A custom `figmaAssetResolver` plugin maps `figma:asset/<filename>` imports to `src/assets/`
- Raw SVG and CSV imports are enabled via `assetsInclude`
