# Changelog

All notable changes to the **Apex** Shopify Online Store 2.0 theme are documented in this file.

## [1.2.0] - 2026-12-23 (Chunk 12: Final QA & Public Release)

### Added

- Created `CHANGELOG.md` documenting release history.
- Added responsive `@container (max-width: 210px)` compact card scaling on `.card` in `styles/components/cards.css`.
- Added empty-store safe fallbacks (`| default: 'Collection'`, `| default: 0`) in `snippets/card-collection.liquid`.

### Changed

- Aligned `.collection-filters__mobile-btn` and `.collection-layout` / `.collection-filters` breakpoints at `768px` in `styles/components/collection.css` with proportional `clamp(200px, 21vw, 270px) minmax(0, 1fr)` grid tracks.
- Updated `styles/utilities/layout.css` with `html, body { overflow-x: clip; }`, fluid `clamp()` section spacing, and `minmax(0, 1fr)` product grid tracks for proportional `320px` to `2000px+` scaling.
- Updated `theme_info` metadata (`theme_version: "1.2.0"`, `theme_author: "Apex Studio"`, documentation and support URLs) in `config/settings_schema.json` and `"version": "1.2.0"` in `package.json`.
- Updated `docs/MASTER_PRODUCTION_ROADMAP.md` marking **Chunk 12** as **Done**.

### Fixed

- Resolved `RemoteAsset` Theme Check warnings on pagination `<link rel="prev">` / `<link rel="next">` tags in `snippets/seo-meta.liquid` to achieve zero errors and zero warnings.

## [1.1.0] - Chunks 0–11 (Architecture, Component Library & Storefront Features)

### Added

- Shopify Online Store 2.0 architecture with Horizon-style `/blocks`, customizable sections, and multi-variant headers, footers, cards, buttons, drawers, and popovers.
- Build and quality toolchain powered by TypeScript, esbuild, TailwindCSS 3.x, Alpine.js 3.x, Stylelint, ESLint, Shopify Theme Check, and Vitest unit tests (`accessibility.test.ts`, `wishlist.test.ts`, `ai-assistant.test.ts`).
- Color schemes with light/dark theme support, RTL layout support, faceted collection filters, dual-thumb price range slider, cart drawer, predictive search, wishlist, and AI assistant utilities.
