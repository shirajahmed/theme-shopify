# Performance Guide

## Philosophy: Minimal JS

Every kilobyte of JavaScript has a cost:

1. Download time
2. Parse time
3. Compile time
4. Execution time

The theme uses Alpine.js (~15kb) as the only JS framework. Everything else is vanilla TypeScript compiled to small bundles.

## Bundle Strategy

| Bundle                  | When Loaded            | Max Size |
| ----------------------- | ---------------------- | -------- |
| `theme.js`              | Every page             | 5kb      |
| `alpine-init.js`        | Every page             | 20kb     |
| `cart-drawer.js`        | Pages with cart drawer | 10kb     |
| `predictive-search.js`  | Pages with search      | 10kb     |
| `product-gallery.js`    | Product pages          | 10kb     |
| `collection-filters.js` | Collection pages       | 10kb     |
| `quick-view.js`         | Pages with quick view  | 8kb      |

**Total worst case (product page)**: ~73kb uncompressed, ~25kb gzipped

## CSS Strategy

- TailwindCSS purges unused utilities — final CSS is only what's used
- Target: < 30kb gzipped for full stylesheet
- Critical CSS (above-fold) inlined in `<head>` — eliminates render-blocking

## Lazy Loading Strategy

- Images: native `loading="lazy"` + IntersectionObserver for background images
- Sections: load section-specific JS only when section is present on page
- Heavy features (quick view, filters): load JS on first interaction (TODO)

## Shopify Section Rendering API

Use the Section Rendering API for dynamic updates instead of full page reloads:

- Cart updates: re-render `cart-drawer` section
- Quick view: fetch product section HTML
- Filter results: re-render `main-collection` section

This avoids full page reloads and keeps the experience fast.

## Measuring Performance

```bash
# Run Lighthouse CI
npx lighthouse https://your-store.myshopify.com --output html

# Check bundle sizes after build
ls -lh assets/*.js assets/*.css
```

Target scores:

- Performance: 90+ (mobile), 95+ (desktop)
- Accessibility: 100
- Best Practices: 100
- SEO: 100
