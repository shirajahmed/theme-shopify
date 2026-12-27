# Apex Theme — UI/UX Grill Audit & Production Elevation Plan

This document captures the concrete visual & UX weaknesses identified during a full code-level UI audit ("grill") and the upgrades executed to elevate **Apex** from a functional starter look to a cohesive, luxury-editorial storefront.

---

## 1. Visual Grill Audit (Root Causes Found)

1. **Dark-Mode & Inverted Surface Contrast Defects:**
   - `.cart-count-bubble` used `color: #fff` on `--color-accent`, which turns white (`255 255 255`) in dark mode, making the cart badge unreadable white-on-white.
   - `.section-scheme--dark` only inverted `.btn-primary`, leaving `.btn-secondary`, `.btn-soft`, `.btn-ghost`, and hero secondary CTAs with dark text/borders against dark backgrounds.
2. **Hero & Slideshow Readability & Framing:**
   - `.hero-banner--full-width` used a `100vw` negative-margin hack prone to horizontal seam/overflow issues, a flat black tint instead of a directional editorial scrim, and an unreadable dark `.btn-secondary` over hero photos.
3. **Conflicting & Missing Section Headers:**
   - `.section-header` had conflicting definitions across `hero.css` and `sections.css`, while `featured-collections.liquid` and `testimonials.liquid` omitted `.section-header` wrappers altogether, causing headings to sit flush against grids with zero breathing room.
4. **Trust Badges Missing Icons & Flat Card Polish:**
   - `sections/trust-badges.liquid` rendered zero icons unless an image asset was manually uploaded, leaving bare text lines on a flat gray band.
   - Product and collection cards lacked frosted-glass action pills, swatch active focus rings, directional overlay vignettes, and cohesive quick-add spacing.
5. **Basic Header & Footer Craft:**
   - Sticky header lacked translucent `backdrop-filter` glass blur and smooth dropdown motion (`display: none -> block`).
   - Footer lacked inline newsletter framing and editorial wordmark presentation by default.

---

## 2. Elevation Roadmap (Executed)

| Track                                                   | Scope                                                                                                                                                                              | Target Files                                                                                                                                                                        |
| ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1. Tokens, Type & Buttons**                           | Optical typography, editorial eyebrow pills, hover elevation micro-interactions, full dark-mode & `.section-scheme--dark` button/card inversion, `.cart-count-bubble` contrast fix | `styles/tokens/colors.css`, `styles/base/typography.css`, `styles/components/buttons.css`                                                                                           |
| **2. Glass Header & Smooth Dropdowns**                  | Translucent frosted sticky header, smooth `opacity/transform` dropdown transitions, circular hover action pills                                                                    | `styles/components/header.css`                                                                                                                                                      |
| **3. Cinematic Hero & Unified Section Headers**         | Directional scrim gradient, frosted subheading badge, high-contrast white/outline hero CTAs, clean split & centered `.section-header` with `View all` links                        | `styles/components/hero.css`, `styles/components/sections.css`, `sections/featured-collections.liquid`, `sections/featured-products.liquid`                                         |
| **4. High-Craft Cards & PDP Media**                     | Studio card backdrop, frosted wishlist & quick-view pills, swatch rings, subtle zoom & arrow cues on collection cards, cleaner PDP gallery framing                                 | `styles/components/cards.css`, `snippets/card-collection.liquid`, `styles/components/product.css`                                                                                   |
| **5. SVG Trust Icons, Testimonials & Editorial Footer** | Built-in `icon-system` SVG badges in `trust-badges`, SVG star icons & quote accents in `testimonials`, inline newsletter bar & editorial footer polish                             | `sections/trust-badges.liquid`, `sections/testimonials.liquid`, `sections/footer-group.json`, `styles/components/footer.css`, `templates/index.json`, `templates/page.contact.json` |
