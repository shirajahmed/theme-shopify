# Deployment Guide

## Development → Staging → Production

### Push to a theme

```bash
# Push to specific theme ID
shopify theme push --theme=THEME_ID --store=your-store.myshopify.com

# Push and publish immediately (use with caution)
shopify theme push --theme=THEME_ID --store=your-store.myshopify.com --publish
```

### Pull from a theme

```bash
shopify theme pull --theme=THEME_ID --store=your-store.myshopify.com
```

## CI/CD with GitHub Actions

See `.github/workflows/theme-check.yml` for automated linting on PRs.

For automated deployment, set these GitHub secrets:

- `SHOPIFY_CLI_TOKEN` — Shopify CLI auth token
- `SHOPIFY_STORE` — Store URL
- `SHOPIFY_THEME_ID` — Target theme ID

## Pre-deployment Checklist

- [ ] `npm run build` succeeds without errors
- [ ] `npm run lint` passes
- [ ] `npm run check` (theme check) passes with no errors
- [ ] Lighthouse score ≥ 90 on mobile
- [ ] Test on real device (iOS Safari, Android Chrome)
- [ ] Test with no products/collections (empty state)
- [ ] Test with 1 product, 1 collection (minimal state)
- [ ] Test cart flow end-to-end
- [ ] Test checkout (Shopify handles this, but verify handoff)

## Theme Store Submission

1. Create a demo store with representative content
2. Run full Lighthouse audit on demo store
3. Run axe accessibility audit
4. Complete Shopify Theme Store submission form
5. Submit for review (typically 2-4 weeks)
