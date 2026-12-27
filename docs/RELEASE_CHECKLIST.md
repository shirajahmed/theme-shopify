# Apex Theme — Demo vs. Public Release Guide

This guide explains how to keep **developer UI-kit demo files** separate from the **clean merchant-ready theme** you publish to other stores or submit to the Shopify Theme Store.

---

## 1. Merchant-Ready Storefront Templates (Keep in Public Release)

Every store installing Apex receives these clean, production storefront templates out of the box:

| Page Type               | Template File                                         | Purpose                                                                                                                                                                                     |
| ----------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Home Page**           | `templates/index.json`                                | Commercial storefront (Hero, Marquee, Collections, Featured Products, Philosophy Split, Shop the Look, Value Pillars, Testimonials, Trust Badges, Newsletter)                               |
| **Collection Page**     | `templates/collection.json`                           | Faceted filters sidebar, sort, Grid/List toggle, quick-add, pagination                                                                                                                      |
| **Product Page (PDP)**  | `templates/product.json`                              | Gallery layouts, swatches, size guide, dynamic checkout, inventory scarcity, rating breakdown, tabs, related & recently viewed products, sticky ATC                                         |
| **About Page**          | `templates/page.about.json`                           | Editorial story, values grid, studio stats, newsletter                                                                                                                                      |
| **Contact Page**        | `templates/page.contact.json`                         | Inquiry form, studio address/hours, FAQ, trust badges                                                                                                                                       |
| **Sample Content Page** | `templates/page.json` / `templates/page.faq.json`     | Clean narrow editorial page & Help/FAQ center                                                                                                                                               |
| **Policy Page**         | `templates/page.policy.json` (+ native `/policies/*`) | Legal/Policy page template complementing Shopify Admin's native Policies (`/policies/privacy-policy`, `/policies/refund-policy`, `/policies/terms-of-service`, `/policies/shipping-policy`) |
| **Wishlist Page**       | `templates/page.wishlist.json`                        | Saved products page backed by Alpine `$store.wishlist`                                                                                                                                      |

---

## 2. How to Manage Internal Developer Demo Files Before Publishing

### During Development / QA

- `sections/header.liquid` has `show_demo_menu` defaulting to **`false`** so fresh merchant installs only see their clean `main-menu`.
- To preview the developer showcase on your own staging store (`shiraj-qvxpbimh.myshopify.com`), enable **Show Demo Pages dropdown in navigation** in **Theme Editor -> Header**, or add pages in Admin pointing to `page.demo-sections`, `page.demo-blocks`, and `page.demo-ui-kit`.

### Before Public Release / Theme Store Packaging

Remove these 5 internal developer-showcase files (plus the `demo-showcase.css` import in `styles/theme.css` and `show_demo_menu` block in `header.liquid` / `mega-menu.liquid` / `mobile-menu.liquid`), then rebuild CSS:

1. `sections/demo-showcase.liquid`
2. `styles/components/demo-showcase.css` (and remove `@import url('./components/demo-showcase.css');` from `styles/theme.css`)
3. `templates/page.demo-sections.json`
4. `templates/page.demo-blocks.json`
5. `templates/page.demo-ui-kit.json`

Then run your release verification checks:

```powershell
npm run build
npm run lint
npm test
shopify theme package
```
