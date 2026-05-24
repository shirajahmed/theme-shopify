# SEO Strategy

## Architecture Overview

SEO logic is centralized in two snippets:

- `seo-meta.liquid` — all `<meta>` tags, OpenGraph, Twitter Cards, canonical, pagination
- `schema-markup.liquid` — JSON-LD structured data per template type
- `breadcrumbs.liquid` — BreadcrumbList schema + semantic nav

## Structured Data (JSON-LD)

| Template   | Schema Type                        |
| ---------- | ---------------------------------- |
| Product    | `Product` with `Offer` per variant |
| Article    | `Article`                          |
| Homepage   | `WebSite` with `SearchAction`      |
| Collection | `CollectionPage` (TODO)            |
| Blog       | `Blog` (TODO)                      |

**Why JSON-LD over microdata**: Google recommends JSON-LD. Easier to maintain, not coupled to HTML structure.

## Canonical URLs

- Shopify provides `canonical_url` variable — always use it, never hardcode
- Variant URLs: Shopify handles canonical pointing to base product URL
- Collection pagination: each page has its own canonical (Shopify default)

## Pagination SEO

- `<link rel="prev">` and `<link rel="next">` in `seo-meta` snippet
- Pages beyond page 1: `<meta name="robots" content="noindex, follow">` to prevent thin content indexing
- Infinite scroll: NOT recommended for SEO — use paginated URLs

## Meta Descriptions

Priority order for description:

1. Page-specific description (product.description, article.excerpt, etc.)
2. `shop.description`
3. `shop.name`

Always truncate to 160 characters to prevent truncation in SERPs.

## OpenGraph / Social Sharing

- `og:image` minimum 1200×630px — use Shopify CDN transformation
- `og:type` varies by template: `product`, `article`, `website`
- Twitter Card: `summary_large_image` for all pages

## Semantic HTML

- One `<h1>` per page — product title, collection title, article title, page title
- Heading hierarchy: h1 → h2 (sections) → h3 (cards) — never skip levels
- `<main>` with `id="main-content"` for skip link target
- `<nav>` with `aria-label` for all navigation landmarks
- `<article>` for product cards and blog posts
- `<section>` with `aria-labelledby` for content sections

## URL Structure

Shopify controls URL structure. Theme cannot change it. Ensure:

- Collection handles are descriptive (merchant responsibility)
- Product handles are descriptive (merchant responsibility)
- Blog handles are descriptive (merchant responsibility)

## Robots / Sitemap

- Shopify auto-generates `sitemap.xml` — no theme action needed
- `robots.txt` is managed via Shopify admin — no theme action needed
- Theme should not add `noindex` except for paginated pages beyond page 1

## Performance as SEO Signal

Google uses Core Web Vitals as ranking signals. See `CORE_WEB_VITALS_STRATEGY.md`.
