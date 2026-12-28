# Demo Store Collections & Mega Menu Structure

Use this exact structure in **Shopify Admin → Products → Collections** and **Content → Menus** so every link, filter, and mega-menu promo tile matches the **Apex** theme.

---

## 1. Automated (Smart) Collections

Create these collections with **Condition: Match all/any** as shown:

| Collection Title       | Handle         | Rule                                      | Featured Image               |
| :--------------------- | :------------- | :---------------------------------------- | :--------------------------- |
| **New Arrivals**       | `new-arrivals` | Product tag `is equal to` `new-arrival`   | `hero-banner.jpg`            |
| **Bestsellers**        | `bestsellers`  | Product tag `is equal to` `bestseller`    | `product-wool-overcoat.jpg`  |
| **Outerwear**          | `outerwear`    | Product type `is equal to` `Outerwear`    | `product-wool-overcoat.jpg`  |
| **Knitwear**           | `knitwear`     | Product type `is equal to` `Knitwear`     | `product-merino-knit.jpg`    |
| **Essentials**         | `essentials`   | Product type `is equal to` `Essentials`   | `product-merino-knit.jpg`    |
| **Accessories & Bags** | `accessories`  | Product type `is equal to` `Accessories`  | `product-leather-tote.jpg`   |
| **Home Objects**       | `home-objects` | Product type `is equal to` `Home Objects` | `product-ceramic-vessel.jpg` |
| **Pre-Order**          | `pre-order`    | Product tag `is equal to` `pre-order`     | `product-wool-overcoat.jpg`  |
| **Gift Guide**         | `gift-guide`   | Product tag `is equal to` `gift-wrap`     | `product-leather-tote.jpg`   |

---

## 2. Main Navigation & Mega Menu (`main-menu`)

Go to **Shopify Admin → Content → Menus → Main menu**.
Create this 3-level hierarchy (matches our `full-width` mega menu style):

```text
Shop                        → /collections/all
├── Apparel
│   ├── Outerwear           → /collections/outerwear
│   ├── Knitwear            → /collections/knitwear
│   └── Essentials          → /collections/essentials
├── Carry & Accessories
│   ├── Accessories & Bags  → /collections/accessories
│   └── Gift Guide          → /collections/gift-guide
└── Featured
    ├── New Arrivals        → /collections/new-arrivals
    ├── Bestsellers         → /collections/bestsellers
    └── Pre-Order           → /collections/pre-order

Collections                 → /collections
├── New Arrivals            → /collections/new-arrivals
├── Bestsellers             → /collections/bestsellers
└── Home Objects            → /collections/home-objects

Objects                     → /collections/home-objects
Journal                     → /blogs/journal
About                       → /pages/about
```

### Mega Menu Promo Tiles (Theme Editor → Header → Add block → Mega menu promo tile)

Set **Header → Mega menu style** to **`Full width`**, then add two `Mega menu promo tile` blocks:

| Block  | `Parent menu item title` | `Promo image`               | `Promo heading`    | `Promo link`               |
| :----- | :----------------------- | :-------------------------- | :----------------- | :------------------------- |
| Tile 1 | `Shop`                   | `product-wool-overcoat.jpg` | `Winter Outerwear` | `/collections/outerwear`   |
| Tile 2 | `Shop`                   | `product-leather-tote.jpg`  | `Structured Carry` | `/collections/accessories` |

> Note: `Parent menu item title` matches the top-level menu link name case-insensitively (`Shop` matches `shop`).

---

## 3. Footer Menus

### Footer Menu 1: `Shop` (or reuse `main-menu` / create `footer-shop`)

- New Arrivals → `/collections/new-arrivals`
- Bestsellers → `/collections/bestsellers`
- Outerwear → `/collections/outerwear`
- Accessories & Bags → `/collections/accessories`
- Home Objects → `/collections/home-objects`

### Footer Menu 2: `Information` (`footer`)

- About Us → `/pages/about`
- Contact → `/pages/contact`
- FAQ → `/pages/faq`
- Size Guide → `/pages/size-guide`
- Shipping & Returns → `/policies/shipping-policy`
