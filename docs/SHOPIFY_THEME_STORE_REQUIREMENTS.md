# Shopify Theme Store Requirements

## Submission Checklist

### Required Files

- [x] `layout/theme.liquid`
- [x] `layout/password.liquid`
- [x] `config/settings_schema.json`
- [x] `config/settings_data.json`
- [x] `locales/en.default.json`
- [x] All standard templates (index, product, collection, cart, 404, etc.)

### Online Store 2.0

- [x] JSON templates (not `.liquid` templates)
- [x] Section groups (header-group, footer-group)
- [x] `content_for_header` in `<head>`
- [x] `content_for_layout` in `<body>`
- [ ] App block support in all sections (`"type": "@app"` block)
- [ ] Metafield support in product/collection sections

### Performance Requirements

- [ ] Lighthouse Performance score ≥ 60 on mobile (Shopify minimum; target 90+)
- [ ] No render-blocking resources
- [ ] Images use `loading="lazy"` (except LCP image)
- [ ] No unused JavaScript loaded on all pages

### Accessibility Requirements

- [ ] WCAG 2.1 AA compliance
- [ ] Skip to content link
- [ ] All images have alt text
- [ ] Keyboard navigable
- [ ] Focus visible on all interactive elements
- [ ] Color contrast ≥ 4.5:1 for normal text

### Theme Store Specific

- [ ] Theme preview works without any products/collections (graceful empty states)
- [ ] All sections have meaningful presets
- [ ] Settings have sensible defaults
- [ ] No hardcoded store-specific content
- [ ] No external CDN dependencies (all assets self-hosted or Shopify CDN)
- [ ] No calls to external APIs from Liquid
- [ ] `powered_by_link` included in footer

## Anti-Patterns to Avoid

### Will Cause Rejection

- External font CDNs (Google Fonts) — use Shopify font picker
- `document.write()` — blocks parsing
- `eval()` — security risk
- Inline event handlers (`onclick=""`) — use event listeners
- `!important` overuse — specificity issues
- Hardcoded prices or product data
- Missing `alt` attributes on images
- Missing `<label>` on form inputs

### Performance Anti-Patterns

- Loading jQuery or other large libraries
- Loading all JS on every page (use section-specific bundles)
- Synchronous XHR requests
- Scroll event listeners without throttling/debouncing
- Large unoptimized images in theme assets

### Liquid Anti-Patterns

- `{% for product in collections.all.products %}` — never iterate all products
- Nested loops without `limit`
- `{% include %}` — use `{% render %}` (scoped, no variable leakage)
- Accessing `all_products` — deprecated and slow

## App Compatibility

Every section should support app blocks:

```json
{
  "type": "@app"
}
```

in the `blocks` array of the schema. This allows review apps, loyalty apps, etc. to inject content.

## Metafield Compatibility

Product and collection sections should support standard Shopify metafields:

- `product.metafields.reviews.rating` — star ratings
- `product.metafields.descriptors.care_guide` — care instructions
- `product.metafields.custom.*` — merchant custom fields

Use `metafield_tag` and `metafield_text` filters where appropriate.
