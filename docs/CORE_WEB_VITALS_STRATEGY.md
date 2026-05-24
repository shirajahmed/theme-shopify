# Core Web Vitals Strategy

## Targets

| Metric | Target  | Priority |
| ------ | ------- | -------- |
| LCP    | < 2.5s  | Critical |
| CLS    | < 0.1   | Critical |
| INP    | < 200ms | High     |
| FCP    | < 1.8s  | High     |
| TTFB   | < 800ms | Medium   |

## LCP (Largest Contentful Paint)

The LCP element is almost always the hero banner image or a product image.

**Strategy:**

- Hero image: `loading="eager"` + `fetchpriority="high"` (see `responsive-image` snippet)
- Preconnect to `cdn.shopify.com` in `<head>` before any other resources
- Font preload for heading font to prevent FOUT delaying LCP text
- No render-blocking CSS — full stylesheet loads async; critical CSS inlined
- `srcset` with correct sizes attribute ensures browser fetches the right resolution

**Implementation checklist:**

- [ ] Inline critical CSS (above-the-fold styles) in `<style>` tag in `<head>`
- [ ] Add `<link rel="preload">` for LCP image in hero section's `content_for_header`
- [ ] Verify hero image has explicit `width` and `height` attributes
- [ ] Test with WebPageTest to confirm LCP element is the hero image

## CLS (Cumulative Layout Shift)

Layout shifts are caused by: images without dimensions, fonts loading, dynamic content injection, ads.

**Strategy:**

- All `<img>` tags have explicit `width` and `height` (see `responsive-image` snippet)
- `aspect-ratio` CSS on image containers prevents shift before image loads
- Font loading: `font-display: swap` with preloaded fonts minimizes FOUT
- `overflow-y: scroll` on `<html>` prevents scrollbar appearance from shifting layout
- Skeleton loaders reserve space for dynamically loaded content
- Cart drawer/modals use `position: fixed` — don't affect document flow

**Anti-patterns to avoid:**

- Never inject content above existing content without reserving space
- Never use `height: auto` on image containers without `aspect-ratio`
- Never load fonts without `font-display: swap`

## INP (Interaction to Next Paint)

INP measures responsiveness to user interactions (clicks, taps, keyboard).

**Strategy:**

- Minimize main thread work: no heavy JS frameworks, no large bundles
- Debounce search input (300ms) to avoid excessive API calls
- Use CSS transitions instead of JS animations where possible
- Event delegation over per-element listeners
- `requestAnimationFrame` for DOM updates after user interaction
- Avoid synchronous `localStorage` reads in event handlers

**Bundle size targets:**

- `theme.js`: < 5kb gzipped
- `alpine-init.js`: < 20kb gzipped (Alpine + plugins)
- Per-section bundles: < 10kb gzipped each

## Asset Loading Strategy

```
<head>
  1. Preconnect hints (cdn.shopify.com, fonts)
  2. Critical CSS (inlined)
  3. CSS variables (inlined via snippet)
  4. Full stylesheet (async via preload trick or media="print")
  5. Font preloads
  6. content_for_header (Shopify injects analytics, etc.)
  7. Alpine + theme JS (defer + type="module")
</head>
```

**Why `defer` + `type="module"`**: Module scripts are deferred by default and execute after HTML parsing. This eliminates render-blocking JS entirely.

## Image Optimization

- Use Shopify CDN image transformations: `image_url: width: X`
- Always provide `srcset` with multiple widths
- Use `sizes` attribute matching actual CSS layout
- `loading="lazy"` for all below-fold images
- `decoding="async"` on all images
- WebP served automatically by Shopify CDN when browser supports it

## Font Optimization

- Use Shopify's `font_picker` — fonts are served from Shopify's CDN
- Preload the heading font (most visible, most likely to cause FOUT)
- `font-display: swap` prevents invisible text during font load
- Limit font variants: 1-2 weights per family maximum
