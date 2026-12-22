# Apex — Master Production Roadmap & Market Release Blueprint

> **Goal:** Turn **Apex** into a commercial, Shopify Theme Store–ready & agency-scalable theme with Horizon-style composable blocks, 2–3+ design variants per component, rich e-commerce features, subtle animations, and zero-code customization in the Shopify Theme Editor.

---

## 1. Current Baseline (`v1.1.0`)

Already implemented and verified (`npm run build`, `stylelint`, `eslint`, `shopify theme check`, `vitest`):

- **Architecture:** Shopify OS 2.0 + Horizon-style `/blocks` (`heading`, `text`, `button`, `spacer`, `image`, `video`, `group`, `accordion`, `divider`, `icon`, `email-signup`, `product-card`) + Alpine.js 3.x + TailwindCSS 3.x + TypeScript + esbuild.
- **Global Theme Settings (`config/settings_schema.json`):** Black & white palette (`--color-primary`, `--color-secondary`, `--color-accent`, `--color-background`, `--color-surface`, `--color-foreground`, `--color-border`), 3 font slots (`font_heading`, `font_body`, `font_accent`), heading scale & uppercase toggle, button styles (`solid`, `outline`, `soft`), badge shapes (`square`, `rounded`, `pill`), and 3 product card variants (`bordered`, `elevated`, `minimal`) with conditional toggles (badges, quick view, quick add, swatches, hover image, vendor, rating).
- **Core Sections:** `header`, `footer`, `announcement-bar` (carousel), `hero-banner` (image + Shopify video), `slideshow`, `marquee`, `multicolumn`, `rich-text`, `image-with-text`, `featured-collections`, `featured-products`, `custom-blocks`, `custom-liquid`, `divider`, `faq`, `testimonials`, `trust-badges`, `newsletter`, `cart-drawer`, `predictive-search`, `quick-view`, `related-products`, `recently-viewed`, `sticky-add-to-cart`, `main-product` (block-based with `@app`), `main-collection`, `main-cart`, `main-page`, `main-blog`, `main-article`, `main-search`, `main-404`, `main-list-collections`.

---

## 2. Multi-Variant Component System (2–3+ Variants Per Component)

To compete with top market themes (Horizon, Prestige, Impulse, Motion), every core UI component should offer **2–3 distinct, selectable variants** in the Theme Editor:

| Component             | Variant 1                      | Variant 2                                | Variant 3                                       | Status                                      |
| :-------------------- | :----------------------------- | :--------------------------------------- | :---------------------------------------------- | :------------------------------------------ |
| **Header**            | Logo Left + Center Nav + Icons | Centered Logo + Split/Bottom Nav         | Minimal Logo + Drawer Trigger + Search Bar      | To Build                                    |
| **Mega Menu**         | Classic Multi-Column Links     | Columns + Featured Collection Cards      | Visual Grid with Promo Banners                  | To Upgrade                                  |
| **Footer**            | 4-Column Classic + Newsletter  | Minimal 1-Row Links + Big Brand Wordmark | Accordion Mobile + Split Newsletter Hero        | To Build                                    |
| **Product Card**      | Bordered (`card--bordered`)    | Elevated Shadow (`card--elevated`)       | Minimal / Editorial (`card--minimal`)           | Done (add Quick-Add-on-Hover option)        |
| **Collection Card**   | Text Below Image               | Text Overlay Inside Image                | Circular / Pill Avatar Card                     | To Upgrade                                  |
| **Buttons**           | Solid (`btn-primary`)          | Outline (`btn-secondary`)                | Soft (`btn-soft`) + Ghost/Link (`btn-ghost`)    | Done                                        |
| **Typography / Text** | Clean Sans Editorial           | Uppercase Tracked Display                | Accent Font Highlight / Editorial Serif Pairing | Done (add Highlight/Gradient text block)    |
| **Cart Experience**   | Slide-Over Drawer              | Mini Cart Popover (Header Dropdown)      | Full Cart Page (`/cart`)                        | Drawer + Page Done; Popover To Build        |
| **Search**            | Full-Width Top Drawer          | Centered Spotlight Modal                 | Inline Header Expandable Bar                    | Top Drawer Done; Spotlight Variant To Build |
| **Product Gallery**   | Thumbnails Bottom              | Thumbnails Left Vertical                 | Stacked Editorial Grid / 2-Col Masonry          | Bottom Done; Left & Stacked To Build        |
| **Variant Picker**    | Pill/Square Buttons            | Dropdown `<select>`                      | Color Swatches + Size Pills                     | Buttons Done; Swatches + Dropdown To Build  |
| **Popups & Overlays** | Promo / Newsletter Popup       | Age Verification / Cookie Consent Bar    | Slide-In Toast Notification + Info Popover      | Quick View Done; Popups/Toasts To Build     |

---

## 3. Horizon-Style Theme Blocks (`/blocks`) Roadmap

Keep all blocks modular so merchants can build custom pages in `sections/custom-blocks.liquid` (and any section supporting `@theme`):

- **Already Built:** `heading`, `text`, `button`, `spacer`, `image`, `video`, `group` (nested container), `accordion`, `divider`, `icon`, `email-signup`, `product-card`.
- **Blocks to Add:**
  - `blocks/collection-card.liquid` — embed any collection with style override.
  - `blocks/countdown.liquid` — live sale/launch countdown timer (`days : hrs : min : sec`) with auto-hide on expiry.
  - `blocks/testimonial.liquid` — standalone quote + star rating + verified author block.
  - `blocks/social-links.liquid` — social media icon row pulling from Theme Settings.
  - `blocks/stats-counter.liquid` — animated metric/stat block (e.g., `50,000+ Customers`, `4.9 ★ Rating`).
  - `blocks/tabs.liquid` — horizontal tab container using nested blocks.
  - `blocks/badge.liquid` — inline pill/status label with icon + custom colors.
  - `blocks/custom-liquid.liquid` — block-level custom Liquid/HTML snippet.

---

## 4. Essential E-Commerce & Market-Grade Features

### A. Multi-Language, Multi-Currency & Shopify Markets

- [ ] **Localization Selector (`snippets/localization-selector.liquid`):** Country/Currency dropdown (`localization` form) and Language selector in Footer and Header/Mobile Menu.
- [ ] **RTL Support:** Complete `dir="rtl"` logical CSS properties (`margin-inline`, `padding-inline`, `inset-inline-start`) across all components.
- [ ] **Full Translations:** Complete `locales/` files (`en.default.json`, `fr.json`, `es.json`, `de.json`, `ar.json` for RTL testing) with 100% key parity.

### B. Free Shipping Progress Bar & Cart Upsells (Major Conversion Feature)

- [ ] **Global Shipping Threshold Settings:** Enable toggle, threshold amount (cents/store currency), progress message (`"Add {{ amount }} more for Free Shipping!"`), and unlocked message (`"You unlocked Free Shipping!"`).
- [ ] **Live Progress Bar Component (`snippets/free-shipping-bar.liquid`):** Renders in both `cart-drawer.liquid` and `main-cart.liquid`, updating dynamically after every add/update/remove.
- [ ] **Cart Drawer Upsells / Complementary Products:** Horizontal mini-cards inside the cart drawer powered by `routes.product_recommendations_url?intent=complementary` with 1-click `+ Add`.
- [ ] **Cart Order Note & Discount Code Preview / Shipping Estimator:** Collapsible order note + shipping rate calculator on `/cart`.

### C. Wishlist System

- [ ] **Zero-Backend Persistent Wishlist (`scripts/wishlist.ts`):** Uses `localStorage` for guests + optional Customer Metafield sync hook for logged-in accounts.
- [ ] **Heart Toggle Button:** Conditional toggle in Product Cards (`card_show_wishlist`) and PDP (`wishlist` block).
- [ ] **Header Wishlist Icon + Counter & Wishlist Drawer / Page Template (`templates/page.wishlist.json`):** View saved items, move directly to cart, or clear list.

### D. Merchandising & PDP Conversion Features

- [ ] **Size Guide Modal Block:** Trigger button next to Size option opening a customizable page/table modal.
- [ ] **Stock Scarcity / Inventory Bar:** Show low-stock indicator (`"Only 3 left in stock"`) when `variant.inventory_quantity <= threshold`.
- [ ] **Color Swatch Image & Hex Mapping:** Support `settings.swatch_map` (e.g., `Midnight:#111111, Sand:#d6cbb8`) + variant featured image swatches.
- [ ] **Pre-Order / Back-in-Stock Support:** Automatic button label swap (`"Pre-order"`) via product tag/metafield + back-in-stock email notify form when sold out.
- [ ] **Shop the Look / Hotspots Section (`sections/shop-the-look.liquid`):** Lifestyle image with interactive numbered pins linking to product cards / quick add.
- [ ] **Before / After Image Comparison Slider (`sections/before-after.liquid`):** Draggable split comparison for skincare, tech, or apparel.
- [ ] **Store Locator / Map & Contact Form Section (`sections/contact-form.liquid`):** Styled contact form with custom fields + store hours/address block.

### E. AI & Smart Storefront Capabilities

- [ ] **Shopify Sidekick / AI-Ready Schemas:** Clear descriptive labels, `info` helper text, and clean semantic presets on every section and block so Shopify's native AI theme tools generate accurate layouts.
- [ ] **AI Product Q&A / Concierge Hook (`sections/ai-assistant.liquid`):** Modular, opt-in floating product-help widget/drawer with configurable endpoint URL (connects to Shopify Inbox, custom LLM proxy, or FAQ intent matcher—zero hardcoded API keys in theme code).
- [ ] **Smart Predictive Search:** Tabbed results (Products, Collections, Articles, Pages), popular search tags, and instant "Add to Cart" from search results.

### F. Custom CSS, Custom JS & Power Overrides

- [ ] **Global Custom CSS & JS Settings (`config/settings_schema.json`):** Safe Theme Settings fields for global custom CSS (injected in `<style>` in `theme.liquid`) and theme-level custom event hooks (`window.__theme.on('cart:updated', ...)`).
- [ ] **Per-Section Custom CSS & Color Override:** Every major section exposes:
  - Color scheme selector (`White`, `Light gray`, `Black`, `Custom`)
  - Override colors toggle (`custom_bg`, `custom_text`, `custom_accent`)
  - Top/bottom padding sliders (`padding_top`, `padding_bottom`)
  - Visibility toggles (`Hide on mobile`, `Hide on desktop`)
  - Optional section-level CSS class / ID for targeted styling.

---

## 5. Simple & Cool Animations (Performance-Safe)

All animations must respect `@media (prefers-reduced-motion: reduce)` and only animate `transform` and `opacity` (zero CLS, 60fps):

- [ ] **Scroll Reveal Directive (`x-intersect` / `IntersectionObserver`):** Subtle fade-in + `12px` upward glide (`data-animate="fade-up"`) with staggered delay on grid cards (`--stagger-index`).
- [ ] **Image Hover & Zoom:** Smooth `scale(1.04)` + secondary image crossfade (already active on cards).
- [ ] **Micro-Interactions:** Tactile button press (`scale(0.98)`), smooth underline reveal on nav/footer links, animated free-shipping progress bar fill, smooth accordion height/icon rotation, and drawer/modal slide+fade transitions.
- [ ] **Optional Global Motion Toggle:** Theme Setting `Enable scroll animations` (checkbox, default `true`) so merchants can disable motion in one click.

---

## 6. Complete Templates & Theme Store Compliance

### Missing Templates to Create

- [ ] `templates/password.json` + `sections/main-password.liquid` (storefront coming-soon / password gate)
- [ ] `templates/customers/login.json` + `sections/main-login.liquid`
- [ ] `templates/customers/register.json` + `sections/main-register.liquid`
- [ ] `templates/customers/account.json` + `sections/main-account.liquid`
- [ ] `templates/customers/order.json` + `sections/main-order.liquid`
- [ ] `templates/customers/addresses.json` + `sections/main-addresses.liquid`
- [ ] `templates/customers/reset_password.json` & `activate_account.json`

### Theme Store Hardening Checklist

- [ ] Replace remaining inline `onclick="..."` handlers in [main-product.liquid](file:///c:/Users/Shirajal/Documents/theme-shopify/sections/main-product.liquid) with clean Alpine/JS event listeners (Shopify Theme Store reviewers reject inline JS handlers).
- [ ] Eliminate all warnings in `shopify theme check` (0 errors, 0 warnings).
- [ ] Verify empty-store rendering (fresh Shopify dev store with 0 products/collections renders clean placeholders everywhere).
- [ ] Create **3–4 Theme Style Presets** (`templates` / `settings_data.json` presets) for demo stores (e.g., _Mono Studio_ B&W, _Warm Editorial_, _Modern Tech_).
- [ ] Achieve **Lighthouse Mobile ≥ 90**, **LCP < 2.5s**, **CLS < 0.1**, **INP < 200ms**, and **WCAG 2.1 AA** keyboard & contrast compliance.

---

## 7. Dark & Light Theme Architecture (Zero-FOUC + Full Token Parity)

Every component, block, section, modal, and form must support **Light Mode**, **Dark Mode**, and **Auto (System)** seamlessly:

### A. Theme Editor Controls (`config/settings_schema.json`)

- **Color Mode Setting:** `default_color_mode` (`light` | `dark` | `system`)
- **Show Mode Toggle:** `show_theme_toggle` (renders a **Switch / Icon Toggle** in Header & Mobile Menu)
- **Light Mode Palette Tokens:** `--color-background` (`#ffffff`), `--color-surface` (`#f6f6f6`), `--color-foreground` (`#111111`), `--color-primary` (`#111111`), `--color-secondary` (`#525252`), `--color-border` (`#e5e5e5`)
- **Dark Mode Palette Tokens (`[data-theme="dark"]`):** `--color-background` (`#0b0b0c`), `--color-surface` (`#161618`), `--color-foreground` (`#f5f5f5`), `--color-primary` (`#ffffff`), `--color-secondary` (`#a3a3a3`), `--color-border` (`#262629`)
- **Dual Brand Logos:** `logo` (Light mode) + `logo_dark` (Dark mode auto-swap)

### B. Zero-FOUC Initialization (`InitColorSchemeScript` Pattern)

- Inline blocking `<script>` in `layout/theme.liquid` `<head>` (before CSS paint) reads `localStorage.getItem('apex-theme')` or `window.matchMedia('(prefers-color-scheme: dark)')` and sets `document.documentElement.dataset.theme = 'light' | 'dark'` + `color-scheme` CSS property immediately so dark mode never flashes white on load.
- Alpine store `$store.theme` (`mode`, `toggle()`, `setMode()`) syncs header/footer toggle switches and persists across pages.

---

## 8. Complete UI Component Design System (MUI-Parity for Shopify)

All components below must follow **WCAG 2.1 AA**, **Dark & Light theme tokens**, **keyboard navigation**, and **2–3+ style variants** where applicable. Implemented via reusable `snippets/ui-*.liquid`, `styles/components/*.css`, `blocks/*.liquid`, and `scripts/ui/*.ts`:

### A. Inputs (14 Components)

| Component                        | Shopify / Alpine Implementation                                      | Variants / Features                                                                         | Status                            |
| :------------------------------- | :------------------------------------------------------------------- | :------------------------------------------------------------------------------------------ | :-------------------------------- |
| **Autocomplete**                 | Predictive search & filter search combobox (`x-data="autocomplete"`) | Async API, keyboard ↑/↓/Enter/Esc, recent searches, clear btn                               | Partial (`predictive-search`)     |
| **Button**                       | `.btn` + `blocks/button.liquid`                                      | Solid, Outline, Soft, Ghost, Icon-only, Loading spinner state, `sm`/`md`/`lg`               | Built (add Loading/Icon-only)     |
| **Button Group**                 | `.btn-group` segmented control                                       | Attached pill/square group, view switcher (Grid/List), variant pills                        | Planned                           |
| **Checkbox**                     | `.ui-checkbox` custom accessible `<input type="checkbox">`           | Indeterminate state, filter count badge, error state, Dark/Light check                      | Partial (`collection-filters`)    |
| **Floating Action Button (FAB)** | `.ui-fab` fixed corner action                                        | Back-to-top, Quick Cart, AI Concierge trigger (`sm`/`md`/`lg`, extended)                    | Planned                           |
| **Number Field**                 | `.quantity-selector` stepper (`-` / input / `+`)                     | Min/max clamping, step validation, disabled boundary states, no inline `onclick`            | Partial (remove inline `onclick`) |
| **Radio Group**                  | `.ui-radio-group`                                                    | Standard radio, Card-style radio (Shipping/Pickup), Color/Size swatch radio                 | Planned                           |
| **Rating**                       | `snippets/rating.liquid` + interactive review input                  | Read-only (full/half/empty stars), interactive hover-select stars                           | Partial (read-only built)         |
| **Select**                       | `.ui-select` native + custom styled dropdown                         | Sort-by, Country/Language, Variant select, label + helper text                              | Partial (`collection-sort`)       |
| **Slider**                       | `.ui-slider` dual-thumb & single-thumb range                         | Collection price range slider, Before/After comparison slider                               | Planned                           |
| **Switch**                       | `.ui-switch` accessible `role="switch"`                              | Dark/Light mode switch, "In-stock only" filter toggle, Subscription toggle                  | Planned                           |
| **Text Field**                   | `.field` / `.field__input`                                           | Outlined, Filled, Underlined; floating label, prefix/suffix icon, char counter, error state | Partial (`forms.css`)             |
| **Transfer List**                | `.ui-transfer-list` (Alpine)                                         | Custom Gift Box / Bundle Builder (Available items ↔ Selected box items)                     | Planned                           |
| **Toggle Button**                | `.ui-toggle` (`aria-pressed`)                                        | Wishlist heart toggle, View mode toggle, Multi-select tag filter                            | Planned                           |

### B. Data Display (10 Components)

| Component      | Shopify / Alpine Implementation                        | Variants / Features                                                                   | Status                      |
| :------------- | :----------------------------------------------------- | :------------------------------------------------------------------------------------ | :-------------------------- |
| **Avatar**     | `.ui-avatar` image / initials / icon                   | Circular/Rounded, `sm`/`md`/`lg`, status dot, Avatar Group (reviewers)                | Planned                     |
| **Badge**      | `snippets/product-badges.liquid` + `.ui-badge`         | Dot badge, numeric count bubble, Sale/New/Sold-Out/Custom (`square`/`rounded`/`pill`) | Built                       |
| **Chip**       | `.filter-chip` + `.ui-chip`                            | Filter chip, Tag chip, Deletable chip (`×`), Selectable chip                          | Partial (`filter-chip`)     |
| **Divider**    | `blocks/divider.liquid` + `sections/divider.liquid`    | Horizontal, Vertical, Inset, With centered text label (`OR` / `Details`)              | Built (add label/vertical)  |
| **Icons**      | `snippets/icon-system.liquid`                          | Unified inline SVG sprite/case library (`1.5px` stroke, `currentColor`, 24+ icons)    | Built (expand to 40+ icons) |
| **List**       | `.ui-list`                                             | Dense/Relaxed, leading icon/avatar, trailing action, nested collapsible sub-list      | Planned                     |
| **Table**      | `.ui-table` responsive wrapper                         | Striped, Bordered, Sticky header; Size Guide, Order History, Comparison Matrix        | Planned                     |
| **Tooltip**    | `.ui-tooltip` (`aria-describedby`)                     | Top/Bottom/Left/Right placement, hover + keyboard focus trigger, Dark/Light contrast  | Planned                     |
| **Typography** | `styles/base/typography.css` + `blocks/heading.liquid` | Fluid `clamp()` H1–H6, Subtitle, Body, Caption, Overline, RTE prose, Truncate         | Built                       |

### C. Feedback (6 Components)

| Component            | Shopify / Alpine Implementation             | Variants / Features                                                                        | Status                      |
| :------------------- | :------------------------------------------ | :----------------------------------------------------------------------------------------- | :-------------------------- |
| **Alert**            | `.ui-alert` (`role="alert"`)                | Info, Success, Warning, Error; Filled / Outlined / Soft; Dismissible                       | Planned                     |
| **Backdrop**         | `.ui-backdrop`                              | Dimmed / Blurred overlay for Drawers, Modals, and Loading states                           | Partial                     |
| **Dialog**           | `.ui-dialog` + `quick-view`                 | Confirmation dialog, Size Guide modal, Promo/Newsletter popup, Age Gate                    | Partial (`quick-view`)      |
| **Progress**         | `.ui-progress` (Linear + Circular)          | Free Shipping threshold bar, Top page loading bar, Circular spinner, Indeterminate         | Partial (`loading-spinner`) |
| **Skeleton**         | `snippets/skeleton-loader.liquid`           | Product card, Text lines, Avatar, Table row shimmer (Dark/Light aware)                     | Partial                     |
| **Snackbar / Toast** | `snippets/ui-toast.liquid` + `$store.toast` | Bottom-right/top-center auto-dismiss queue (`Add to cart`, `Saved to wishlist`, `Copied!`) | Planned                     |

### D. Surfaces (4 Components)

| Component     | Shopify / Alpine Implementation                          | Variants / Features                                                                     | Status                    |
| :------------ | :------------------------------------------------------- | :-------------------------------------------------------------------------------------- | :------------------------ |
| **Accordion** | `sections/faq.liquid` + `blocks/accordion.liquid`        | Native `<details>` + smooth height animation, icon rotation, group single-open mode     | Built                     |
| **App Bar**   | `sections/header.liquid` + `announcement-bar.liquid`     | 3 Header variants, sticky hide-on-scroll-down / show-on-scroll-up option                | Partial (1 variant built) |
| **Card**      | `snippets/card-product.liquid`, `card-collection.liquid` | Product Card (3 variants), Collection Card (3 variants), Article Card, Testimonial Card | Partial                   |
| **Paper**     | `.ui-paper` surface container                            | Elevation 0 (flat border), 1, 2, 3 (`--color-surface` + `--shadow-*`)                   | Planned                   |

### E. Navigation (10 Components)

| Component             | Shopify / Alpine Implementation                       | Variants / Features                                                             | Status                   |
| :-------------------- | :---------------------------------------------------- | :------------------------------------------------------------------------------ | :----------------------- |
| **Bottom Navigation** | `sections/mobile-bottom-nav.liquid`                   | Fixed mobile app bar (Home, Search, Shop, Wishlist, Cart with live count)       | Planned                  |
| **Breadcrumbs**       | `snippets/breadcrumbs.liquid`                         | Semantic `<ol>` + JSON-LD `BreadcrumbList` + `/` or `>` separator               | Built                    |
| **Drawer**            | `cart-drawer`, `mobile-menu`, `collection-filters`    | Left, Right, Top, Bottom sheets with focus management & body scroll lock        | Built                    |
| **Link**              | `.ui-link`                                            | Animated underline, subtle muted, external-link indicator                       | Partial                  |
| **Menu & Menubar**    | `snippets/mega-menu.liquid`                           | Desktop horizontal menubar, multi-column mega menu, context/account dropdown    | Partial                  |
| **Pagination**        | `snippets/pagination.liquid`                          | Numbered pages, Prev/Next, "Load More" AJAX button, Infinite Scroll option      | Partial (numbered built) |
| **Speed Dial**        | `.ui-speed-dial` (Alpine)                             | Expandable floating quick-action menu on mobile (Chat, Wishlist, Top)           | Planned                  |
| **Stepper**           | `.ui-stepper` (Alpine)                                | Horizontal/Vertical step indicator for Bundle Builder & Product Finder Quiz     | Planned                  |
| **Tabs**              | `sections/product-tabs.liquid` + `blocks/tabs.liquid` | Underline, Pill/Segmented, Vertical tabs with keyboard Left/Right arrow support | Partial (`product-tabs`) |

### F. Layout (5 Components)

| Component      | Shopify / Alpine Implementation               | Variants / Features                                                        | Status  |
| :------------- | :-------------------------------------------- | :------------------------------------------------------------------------- | :------ |
| **Box**        | `blocks/group.liquid`                         | Generic padding/margin/surface/border wrapper                              | Built   |
| **Container**  | `.page-width`, `.narrow-width`, `.full-width` | Fluid max-width containers driven by Theme Settings                        | Built   |
| **Grid**       | `.grid-products`, `.ui-grid`                  | Responsive 1–6 col CSS grid + asymmetric editorial splits                  | Built   |
| **Stack**      | `.ui-stack` (`theme-block-group`)             | Vertical/Horizontal flex stack with configurable `gap`, `align`, `justify` | Built   |
| **Image List** | `sections/lookbook.liquid` / Gallery          | Standard grid, Masonry UGC gallery, Quilted/Editorial collage              | Planned |

### G. Utilities (11 Components)

| Utility                   | Shopify / Alpine Implementation                      | Purpose                                                                              | Status                              |
| :------------------------ | :--------------------------------------------------- | :----------------------------------------------------------------------------------- | :---------------------------------- | ------- |
| **Click-Away Listener**   | Alpine `@click.outside`                              | Close popovers, dropdowns, and mini-cart when clicking outside                       | Built-in (Alpine)                   |
| **CSS Baseline**          | `reset.css` + `typography.css` + `accessibility.css` | Normalized box-sizing, font smoothing, `[x-cloak]`, `:focus-visible`                 | Built                               |
| **InitColorSchemeScript** | Inline `<head>` script in `layout/theme.liquid`      | Zero-FOUC `data-theme="light                                                         | dark"` detection before first paint | Planned |
| **Modal & Portal**        | `#modal-portal` + Alpine `x-teleport`                | Render modals/drawers at `<body>` root to avoid parent `overflow`/`z-index` clipping | Partial                             |
| **No SSR / Client Guard** | `.no-js` → `.js` + `x-cloak` + client widgets        | Progressive enhancement + client-only hydrators (Wishlist, Recently Viewed)          | Built                               |
| **Popover & Popper**      | `.ui-popover` (Alpine + Anchor/Viewport clamp)       | Mini Cart Popover, Account Menu, Share Menu, Info Popover                            | Planned                             |
| **Textarea Autosize**     | `x-autosize` Alpine directive                        | Auto-expanding textarea for Cart Order Note & Contact Form                           | Planned                             |
| **Transitions**           | `styles/tokens/motion.css` + Alpine `x-transition`   | Fade, Slide, Collapse, Scale (all respecting `prefers-reduced-motion`)               | Partial                             |
| **Media Query Observer**  | `window.__theme.mq` (`matchMedia` helper)            | Reactive mobile/tablet/desktop state for JS components & `useMediaQuery` parity      | Planned                             |

### H. Advanced Data & Commerce Modules ("MUI X" Equivalents)

| Module                  | Shopify Storefront Use Case              | Implementation                                                                                          | Status  |
| :---------------------- | :--------------------------------------- | :------------------------------------------------------------------------------------------------------ | :------ |
| **Data Grid**           | **B2B / Wholesale Quick Order Table**    | Searchable, sortable variant matrix (SKU, Size, Color, Stock, Price, Qty stepper, Bulk Add to Cart)     | Planned |
| **Date & Time Pickers** | **Delivery Date / Pickup Time Selector** | Native + styled date/time picker with blackout dates (weekends/holidays) saved to Cart attributes       | Planned |
| **Charts**              | **Rating Breakdown & Fit/Impact Meters** | Accessible CSS/SVG horizontal bar charts (`5★` to `1★` distribution, True-to-Size fit scale, Eco score) | Planned |
| **Tree View**           | **Nested Category & Filter Explorer**    | Multi-level expandable collection/menu tree in Collection Sidebar & Mobile Menu                         | Planned |

---

## 9. Missing Critical E-Commerce & Production Components (Expert Additions)

Components not in the MUI list that are **mandatory for a top-selling commercial Shopify theme**:

1. **Product Media Zoom & Lightbox:** Click-to-zoom / pinch-to-zoom modal on PDP images + keyboard gallery navigation.
2. **3D / AR Model Viewer:** Native Shopify `<model-viewer>` integration in `product-gallery.liquid` for 3D product media.
3. **Scroll-Snap Carousel (`snippets/ui-carousel.liquid`):** Zero-dependency CSS `scroll-snap` slider with prev/next arrows + progress dots (for Featured Collections, Upsells, Testimonials, Mobile Product Gallery).
4. **Copy-to-Clipboard Utility:** 1-click copy for Discount Codes (in Announcement Bar / Promo Popup) and Share URLs + Toast feedback.
5. **Cookie / GDPR Consent Banner & Age Verification Gate:** Configurable modal/bar respecting Shopify Customer Privacy API.
6. **Store Pickup Availability Drawer:** Renders `variant.store_availabilities` on PDP ("Pickup available at Downtown Store — Ready in 2 hours").
7. **Gift Wrap & Gift Message Option:** Toggle in Cart Drawer / Cart Page that adds a configurable gift-wrap product/attribute.
8. **Back-in-Stock & Pre-Order State:** Automatic "Pre-order" button label + sold-out email notification form.
9. **Product Comparison Drawer / Page:** Side-by-side spec & price comparison table for up to 4 products.
10. **Guided Product Finder / Quiz Section:** Multi-step Stepper quiz recommending matching products/collections.
11. **Print Stylesheet (`styles/utilities/print.css`):** Clean print layout for Gift Cards, Order Confirmations, and Size Guides.
12. **Empty State Illustrations:** Graceful empty states for Cart, Search, Collection filters, Wishlist, and Fresh Stores with 0 products.

---

## 10. Phased Execution Plan & Git Workflow

### Development & Commit Workflow

After every new feature or bug fix:

1. Run `npm run build`
2. Run `npm run lint:js`, `npm run lint:css`, `npm run lint:liquid`, and `npm test`
3. Verify in both **Light Mode** and **Dark Mode** + mobile & desktop viewports
4. Commit using Conventional Commits (see [CONTRIBUTING.md](../CONTRIBUTING.md)):
   - `feat: ...` | `fix: ...` | `perf: ...` | `a11y: ...` | `docs: ...`

### Build Phases

1. **Phase 1 — Dark/Light Engine, Core UI Primitives & Required Templates:**
   - Dual Light/Dark CSS token system + `InitColorSchemeScript` in `theme.liquid` + Header Dark Mode `Switch` + Dual logo support.
   - Base UI primitives (`ui-alert`, `ui-toast`, `ui-tooltip`, `ui-switch`, `ui-radio`, `ui-table`, `ui-popover`, `ui-progress`, `ui-carousel`).
   - Required templates (`password.json`, `customers/login`, `register`, `account`, `order`, `addresses`, `reset_password`, `activate_account`).
   - Remove remaining inline `onclick` handlers in `main-product.liquid` & fix all Theme Check warnings.
2. **Phase 2 — Multi-Variant Core Layout:**
   - 3 Header variants + Mobile Bottom Navigation + Mega Menu upgrades.
   - 3 Footer variants + Localization selector (Multi-Language & Multi-Currency) + RTL pass.
   - 3 Collection Card variants + Mini Cart Popover + Spotlight Search variant + Left/Stacked Product Gallery + Price Range Slider.
3. **Phase 3 — Conversion, Wishlist & Merchandising:**
   - Free Shipping Progress Bar + Cart Upsells + Gift Wrap / Delivery Date Picker.
   - Full Wishlist system (`localStorage` + Drawer/Page + Heart toggle).
   - Size Guide modal, Stock Scarcity, Rating Breakdown chart, Swatch Color/Image Map, Store Pickup availability, Image Zoom & 3D model viewer.
4. **Phase 4 — Advanced Sections, Blocks & Popups:**
   - Remaining `/blocks` (`collection-card`, `countdown`, `testimonial`, `social-links`, `stats-counter`, `tabs`, `badge`, `custom-liquid`).
   - Advanced sections: `shop-the-look`, `before-after`, `contact-form`, `quick-order-grid` (Data Grid), `product-compare`, `guided-quiz` (Stepper).
   - Popups & overlays: Promo/Newsletter Popup, Cookie/Age Gate, FAB / Speed Dial.
5. **Phase 5 — Motion, AI & Power Developer Tools:**
   - Scroll-reveal `IntersectionObserver` + stagger animations (`prefers-reduced-motion` compliant).
   - Global & per-section Custom CSS + JS event bus (`window.__theme.on(...)`).
   - AI Shopping Assistant / Q&A hook + Sidekick-ready schemas.
6. **Phase 6 — Demo Presets, QA & Public Release:**
   - 4 Niche Style Presets (Mono Studio, Editorial Luxury, Modern Tech, Organic Minimal).
   - Full Lighthouse (≥ 90), Core Web Vitals, WCAG 2.1 AA, cross-browser & empty-store QA.
   - Merchant documentation site & public / Shopify Theme Store release.

---

## 11. Shopify Latest Docs, App Ecosystem & Support Integration Standards

To ensure **Shopify Theme Store approval**, **seamless 3rd-party app compatibility**, and **easy merchant/agency support**, every phase must meet these official Shopify standards:

### A. Official Shopify Platform & App Integration Hooks

- **App Blocks & App Embeds:**
  - Support `"type": "@app"` blocks in `main-product`, `main-cart`, `main-collection`, `footer`, `header`, and `custom-blocks`.
  - Keep `{{ content_for_header }}` and clean semantic DOM hooks (`#product-form-*`, `#cart-drawer`, `#main-collection-wrapper`) so App Embeds (reviews, loyalty, upsells, chat, pixels) mount cleanly.
- **Standardized Storefront JS Events (`window.__theme.events` & DOM Events):**
  - Emit standard events on `document` / `window` (`cart:added`, `cart:updated`, `cart:error`, `variant:change`, `shopify:section:load`, `shopify:section:select`, `shopify:block:select`) so Theme Editor live-reloading AND third-party apps work without page refreshes.
- **Theme Editor (`Shopify.designMode`) Support:**
  - Handle `shopify:section:load`, `shopify:section:unload`, `shopify:block:select`, and `shopify:block:deselect` cleanly so Alpine components, sliders, and carousels re-initialize automatically inside the Shopify Theme Editor.
- **Shopify Native Commerce Features:**
  - **Subscriptions / Selling Plans:** Support `product.selling_plan_groups` & `item.selling_plan_allocation` on PDP and Cart.
  - **Shopify Bundles & Discounts:** Render `item.item_components` and `item.line_level_discount_allocations` in Cart Drawer & Cart Page.
  - **Gift Card Recipient Form:** Support `gift_card_recipient` inputs (`properties[__shopify_send_gift_card_to_recipient]`) on gift card products.
  - **Shop Pay Installments & Dynamic Checkout:** Render `{{ form | payment_terms }}` and `{{ form | payment_button }}` in PDP `buy_buttons` block.
  - **Follow on Shop:** Support `{{ shop | login_button: action: 'follow' }}` in Footer.
  - **Combined Listings & Swatches (`option_value.swatch`):** Use Shopify's native `value.swatch.color` and `value.swatch.image` (Markets/Combined Listings standard) before falling back to hex maps.
  - **Dynamic Sources / Metafields & Metaobjects:** All text, image, color, and list schema settings must stay compatible with Shopify Dynamic Sources.

### B. Strict Theme Store & Security Rules (Zero Rejection Risks)

- **No Inline JS Event Attributes:** Replace all remaining `onclick="..."` (in `main-product.liquid`) and `onchange="..."` (in `main-collection.liquid` & `collection-filters.liquid`) with Alpine/JS listeners.
- **No External CDNs or Unverified Scripts:** Bundle all JS/CSS locally into `assets/` via `esbuild` and `postcss`; load fonts exclusively via Shopify `font_picker` + `font_url`.
- **Theme Check Cleanliness:** `shopify theme check` must pass with **0 errors and 0 warnings** (including replacing `RemoteAsset` warnings in `seo-meta.liquid`).
- **Support & Documentation Readiness:**
  - Populate `theme_info` in `config/settings_schema.json` (`theme_name`, `theme_version`, `theme_author`, `theme_documentation_url`, `theme_support_url`).
  - Maintain clear merchant setup docs, changelog (`CHANGELOG.md`), and semantic versioned releases so merchants and support teams can troubleshoot or upgrade any store cleanly.
