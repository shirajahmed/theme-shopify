# Apex — Master Production Roadmap & Market Release Blueprint

> **Goal:** Build **Apex** into a commercial, Shopify Theme Store–grade & agency-scalable theme with Horizon-style composable blocks, 2–3+ design variants per component, full Dark/Light mode, rich e-commerce features, smooth animations, and 100% Shopify latest doc & third-party app compatibility.

---

## 1. Live Chunk Progress Tracker

| Chunk        | Scope                                                                                                                                                                                                                                                                                                                 | Status      | Verification               |
| :----------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------- | :------------------------- |
| **Chunk 0**  | Core Theme Foundation, 12 Horizon `/blocks`, B&W Editorial UI, JS/UI Bug Fixes                                                                                                                                                                                                                                        | **Done**    | Build + Lint + Theme Check |
| **Chunk 1**  | Dark/Light Engine (`InitColorSchemeScript`), Base UI Primitives (`ui.css`, Toast, Alert), Compliance (no inline JS), `password` & 7 Customer Templates                                                                                                                                                                | **Done**    | 110 files, 0 errors        |
| **Chunk 2**  | 3 Header Variants, Full-Width Mega Menu, Mobile Bottom Nav, 3 Footer Variants, Localization, Follow on Shop, 3 Collection Card Variants, Mini Cart Popover, Spotlight Search, 3 Product Gallery Layouts, RTL Drawer                                                                                                   | **Done**    | 113 files, 0 errors        |
| **Chunk 3**  | **Cart Conversion Pack:** Free Shipping Bar, Cart Upsells, Gift Wrap & Autosize Order Note, Delivery Date/Time Picker, Bundles & Line Discounts, `@app` in Cart                                                                                                                                                       | **Done**    | Verified                   |
| **Chunk 4**  | **Wishlist System:** `$store.wishlist`, Card & PDP Heart Toggle, Header Counter, Wishlist Drawer & `page.wishlist.json`                                                                                                                                                                                               | **Done**    | Verified                   |
| **Chunk 5**  | **PDP Merchandising & Native Shopify Commerce:** Native Swatches (`value.swatch`), Selling Plans / Subscriptions, Shop Pay (`payment_terms`), Gift Card Recipient Form, Stock Scarcity, Store Pickup Drawer, Size Guide Modal (`ui-table`), Rating Breakdown Chart, Pre-Order / Back-in-Stock                         | **Done**    | Verified                   |
| **Chunk 6**  | **Collection & Search Power Features:** Dual-Thumb Price Range Slider, Load-More / Infinite Scroll Pagination, Grid/List Switcher (`Button Group`), Tree View Category Explorer, Tabbed Predictive Search, Empty State Illustrations                                                                                  | **Done**    | Verified                   |
| **Chunk 7**  | **Remaining Horizon `/blocks` & Interactive UI Primitives:** Blocks (`collection-card`, `countdown`, `testimonial`, `social-links`, `stats-counter`, `tabs`, `badge`, `custom-liquid`) + UI (`ui-switch`, `ui-radio-group`, `ui-checkbox`, `ui-tooltip`, `ui-stepper`, `ui-transfer-list`, `ui-fab`, `ui-speed-dial`) | **Next**    | —                          |
| **Chunk 8**  | **Advanced Sections & Popups:** Sections (`shop-the-look`, `before-after`, `contact-form`, `quick-order-grid`, `product-compare`, `guided-quiz`) + Popups (Promo/Exit-Intent, Cookie/GDPR Consent, Age Gate, Copy-to-Clipboard)                                                                                       | **Pending** | —                          |
| **Chunk 9**  | **Motion, Image Zoom, 3D/AR & Power Tools:** Scroll-Reveal + Stagger Animations + Motion Toggle, PDP Zoom/Lightbox + `<model-viewer>`, Global & Per-Section Custom CSS + JS Event Bus, Print Stylesheet (`print.css`)                                                                                                 | **Pending** | —                          |
| **Chunk 10** | **AI Features & Sidekick Optimization:** AI Shopping Assistant / Product Q&A (`ai-assistant.liquid`), Sidekick-ready rich schemas & semantic presets                                                                                                                                                                  | **Pending** | —                          |
| **Chunk 11** | **Theme Style Presets & Multi-Language Expansion:** 4 Niche Presets (Mono Studio, Editorial Luxury, Modern Tech, Organic Minimal), `locales/` (`en`, `fr`, `es`, `de`, `ar` RTL), Full RTL QA                                                                                                                         | **Pending** | —                          |
| **Chunk 12** | **Final QA & Public Release:** 0 Theme Check warnings (`seo-meta.liquid`), Empty-Store Audit, Lighthouse ≥ 90 / CWV / WCAG 2.1 AA, `CHANGELOG.md`, Support Docs & Submission                                                                                                                                          | **Pending** | —                          |

---

## 2. Sequential Chunk Specifications (Remaining Work: Chunk 3 → Chunk 12)

### Chunk 3 — Cart Conversion Pack (Done)

- [x] **Free Shipping Progress Bar (`snippets/free-shipping-bar.liquid`):** Theme Setting toggle, threshold amount, progress & unlocked messages; live updates inside Cart Drawer, Mini Cart Popover, and Cart Page.
- [x] **Cart Upsells (`complementary` recommendations):** Horizontal mini-cards inside Cart Drawer using `/recommendations/products.json?intent=complementary` with 1-click `+ Add`.
- [x] **Gift Wrap & Autosize Order Note:** Configurable gift-wrap toggle + `x-autosize` textarea in Cart Drawer & Cart Page.
- [x] **Delivery Date & Pickup Time Slot Picker (Date/Time Picker):** Styled date/time inputs with weekend/blackout validation saved to `cart.attributes`.
- [x] **Shopify Bundles & Automatic Discounts:** Render `item.item_components` and `item.line_level_discount_allocations` + `cart.cart_level_discount_applications` in Cart Drawer & Cart Page + `@app` blocks in `main-cart.liquid`.

### Chunk 4 — Wishlist System (Done)

- [x] **Wishlist Store (`scripts/utils/wishlist.ts` + `$store.wishlist`):** Persistent `localStorage` store + `wishlist:updated` event + Toast feedback.
- [x] **Heart Toggle Button:** Conditional toggle on Product Cards (`card_show_wishlist`) and PDP (`wishlist` block) + Toast notification feedback.
- [x] **Header Counter & Wishlist Drawer / Page (`templates/page.wishlist.json`):** View saved items, move directly to cart, or clear list.

### Chunk 5 — PDP Merchandising & Native Shopify Commerce (Done)

- [x] **Native Shopify Swatches + Hex/Image Map:** Prioritizes `value.swatch.color` & `value.swatch.image`, falls back to `settings.swatch_map` (`snippets/swatch-style.liquid`), and includes Dropdown `<select>` variant picker option.
- [x] **Selling Plans / Subscriptions UI:** Supports `product.selling_plan_groups` on PDP and `item.selling_plan_allocation` in Cart.
- [x] **Shop Pay Installments & Gift Card Recipient Form:** Added `{{ form | payment_terms }}` in PDP `buy_buttons` and `snippets/gift-card-recipient-form.liquid` on gift card products.
- [x] **Stock Scarcity & Store Pickup Availability Drawer:** Low-stock counter (`variant.inventory_quantity <= threshold`) + `variant.store_availabilities` drawer.
- [x] **Size Guide Modal & Rating Breakdown Chart:** Modal (`snippets/size-guide-modal.liquid`) using `.ui-table` + `snippets/rating-breakdown.liquid` `5★ → 1★` bar chart + Fit Scale meter.
- [x] **Pre-Order & Back-in-Stock Notify:** Automatic `"Pre-order"` label via tag/metafield + sold-out email notify form.

### Chunk 6 — Collection & Search Power Features (Done)

- [x] **Dual-Thumb Price Range Slider:** Interactive min/max range slider synced 2-way with `collection-filters.ts`.
- [x] **Load-More & Infinite Scroll Pagination:** Configurable pagination mode (`numbered` | `load-more` | `infinite`) + `@app` blocks in `main-collection.liquid`.
- [x] **View Switcher (`Button Group`) & Tree View Category Explorer:** Grid vs List switcher + nested `snippets/tree-view.liquid` category explorer in sidebar.
- [x] **Tabbed Predictive Search & Empty States:** Filter tabs (All, Products, Collections, Articles, Pages), popular search chips, `inline-bar` search variant, and `snippets/empty-state.liquid`.

### Chunk 7 — Remaining Horizon `/blocks` & Interactive UI Primitives

- [ ] **New `/blocks`:** `collection-card.liquid`, `countdown.liquid`, `testimonial.liquid`, `social-links.liquid`, `stats-counter.liquid`, `tabs.liquid`, `badge.liquid`, `custom-liquid.liquid`.
- [ ] **Interactive UI Primitives:** `ui-switch`, `ui-radio-group` (including card-style shipping/pickup radios), `ui-checkbox` (indeterminate), `ui-tooltip`, `ui-stepper`, `ui-transfer-list` (Bundle/Gift Box builder), `ui-fab`, and `ui-speed-dial`.

### Chunk 8 — Advanced Sections & Popups

- [ ] **Advanced Sections:**
  - `sections/shop-the-look.liquid` (lifestyle image + clickable numbered product hotspots)
  - `sections/before-after.liquid` (draggable image comparison slider)
  - `sections/contact-form.liquid` (styled inquiry form + store info/map)
  - `sections/quick-order-grid.liquid` (B2B Data Grid with search, sort, bulk qty steppers, live subtotal, bulk ATC)
  - `sections/product-compare.liquid` (side-by-side comparison table up to 4 products)
  - `sections/guided-quiz.liquid` (Stepper-based product finder quiz)
- [ ] **Popups, Overlays & Utilities:** Promo/Newsletter Exit-Intent Popup, Cookie/GDPR Consent Bar (Customer Privacy API), Age Verification Gate, and 1-click Copy-to-Clipboard (discount codes / share links).

### Chunk 9 — Motion, Image Zoom, 3D/AR & Developer Power Tools

- [ ] **Motion System:** Scroll-reveal `IntersectionObserver` (`data-animate="fade-up"`), staggered grid card reveal, and global `Enable scroll animations` toggle (`prefers-reduced-motion` compliant).
- [ ] **PDP Image Zoom/Lightbox & 3D/AR:** Click/pinch zoom modal + native `<model-viewer>` for Shopify 3D product media.
- [ ] **Power Overrides:** Global Custom CSS setting (`theme.liquid`), per-section Custom CSS class & visibility toggles (`Hide on mobile` / `Hide on desktop`), and Print Stylesheet (`styles/utilities/print.css`).

### Chunk 10 — AI Features & Sidekick Optimization

- [ ] **AI Shopping Assistant (`sections/ai-assistant.liquid`):** Opt-in product Q&A drawer/widget with configurable endpoint URL (connects to Shopify Inbox, custom LLM proxy, or FAQ intent matcher—zero hardcoded keys).
- [ ] **Sidekick-Ready Schemas:** Audit all sections and blocks for semantic naming, helpful `info` strings, and clean presets.

### Chunk 11 — Theme Style Presets & Multi-Language Expansion

- [ ] **4 Niche Theme Presets:** _Mono Studio_ (B&W), _Editorial Luxury_, _Modern Tech_, and _Organic Minimal_.
- [ ] **Full Localization & RTL:** Complete `locales/es.json`, `locales/de.json`, and `locales/ar.json` (with full RTL layout QA).

### Chunk 12 — Final QA, Theme Check Zero-Warnings & Public Release

- [ ] Resolve the 2 `RemoteAsset` warnings in `snippets/seo-meta.liquid` (**0 errors, 0 warnings**).
- [ ] Test fresh empty store (0 products/collections), Lighthouse Mobile ≥ 90, LCP < 2.5s, CLS < 0.1, INP < 200ms, WCAG 2.1 AA, and full responsive pass (`320px`, `390px`, `800px`, `1280px`, `2000px+`).
- [ ] Populate real documentation/support URLs in `config/settings_schema.json` + create `CHANGELOG.md` + publish release.

---

## 3. Multi-Variant Component System Matrix

| Component             | Variant 1                     | Variant 2                              | Variant 3                               | Status                         |
| :-------------------- | :---------------------------- | :------------------------------------- | :-------------------------------------- | :----------------------------- |
| **Header**            | Logo Left (`logo-left`)       | Logo Center (`logo-center`)            | Minimal Drawer (`minimal-drawer`)       | **Done** (Chunk 2)             |
| **Mega Menu**         | Compact Dropdown (`dropdown`) | Full-Width Multi-Column (`full-width`) | Promo Cards / Visual Grid               | **2/3 Done** (Chunk 2)         |
| **Footer**            | Classic Columns (`columns`)   | Minimal Row (`minimal`)                | Editorial Wordmark (`editorial`)        | **Done** (Chunk 2)             |
| **Product Card**      | Bordered (`card--bordered`)   | Elevated (`card--elevated`)            | Minimal (`card--minimal`)               | **Done** (Chunk 0)             |
| **Collection Card**   | Text Below (`below`)          | Overlay (`overlay`)                    | Circular / Pill (`pill`)                | **Done** (Chunk 2)             |
| **Buttons**           | Solid (`btn-primary`)         | Outline (`btn-secondary`)              | Soft (`btn-soft`) + Ghost (`btn-ghost`) | **Done** (Chunk 0)             |
| **Typography**        | Clean Sans                    | Uppercase Tracked                      | Accent / Display Pairing                | **Done** (Chunk 0)             |
| **Cart Experience**   | Slide-Over Drawer             | Mini Cart Popover                      | Full Cart Page (`/cart`)                | **Done** (Chunk 2)             |
| **Search**            | Top Drawer (`top-drawer`)     | Spotlight Modal (`spotlight`)          | Compact Header Bar (`inline-bar`)       | **Done** (Chunk 6)             |
| **Product Gallery**   | Thumbnails Bottom             | Thumbnails Left                        | Stacked Editorial Grid                  | **Done** (Chunk 2)             |
| **Variant Picker**    | Pill/Square Buttons           | Dropdown `<select>`                    | Native Swatches + Size Pills            | **Done** (Chunk 5)             |
| **Popups & Overlays** | Quick View + Toast            | Promo / Cookie / Age Gate              | Size Guide + Info Popovers              | **1/3 Done** (Chunk 1 / 5 / 8) |

---

## 4. Horizon-Style Theme Blocks (`/blocks`) Inventory

- **Built (12 Blocks):** `heading`, `text`, `button`, `spacer`, `image`, `video`, `group` (nested `@theme` container), `accordion`, `divider`, `icon`, `email-signup`, `product-card`.
- **Planned (Chunk 7 — 8 Blocks):** `collection-card`, `countdown`, `testimonial`, `social-links`, `stats-counter`, `tabs`, `badge`, `custom-liquid`.

---

## 5. Dark & Light Theme Architecture

- **Implemented in Chunk 1:**
  - `default_color_mode` (`light` | `dark` | `system`) + `show_theme_toggle` + 7 Dark Mode palette color pickers in `config/settings_schema.json`.
  - Dual `:root, [data-theme='light']` and `[data-theme='dark']` tokens in `snippets/css-variables.liquid` & `styles/tokens/colors.css`.
  - Zero-FOUC inline `InitColorSchemeScript` in `layout/theme.liquid` & `layout/password.liquid`.
  - Alpine `$store.theme` + `snippets/theme-toggle.liquid` + dual `logo` / `logo_dark` swap in `sections/header.liquid`.

---

## 6. Complete UI Component Design System (MUI & MUI X Parity)

### A. Inputs (14 Components)

| Component                        | Implementation                                              | Status                   | Target Chunk |
| :------------------------------- | :---------------------------------------------------------- | :----------------------- | :----------- |
| **Autocomplete**                 | `predictive-search` + filter combobox                       | **Done**                 | Chunk 6      |
| **Button**                       | `.btn` + `blocks/button.liquid` (Solid/Outline/Soft/Ghost)  | **Done**                 | Chunk 0 / 1  |
| **Button Group**                 | `.btn-group` segmented control (Grid/List, pills)           | **Done**                 | Chunk 6      |
| **Checkbox**                     | Collection filter checkboxes + indeterminate state          | Partial                  | Chunk 7      |
| **Floating Action Button (FAB)** | `.ui-fab` (Back-to-top, Quick Cart, AI trigger)             | Planned                  | Chunk 7      |
| **Number Field**                 | `.quantity-selector` stepper (no inline `onclick`)          | **Done**                 | Chunk 1      |
| **Radio Group**                  | `.ui-radio-group` (standard + shipping/pickup card radios)  | Planned                  | Chunk 7      |
| **Rating**                       | `snippets/rating.liquid` + interactive review stars         | Partial                  | Chunk 5      |
| **Select**                       | Sort-by, Localization (`@change`), Variant select           | **Done**                 | Chunk 2      |
| **Slider**                       | Dual-thumb price range (+ Before/After in Chunk 8)          | **Partial (Price Done)** | Chunk 6 / 8  |
| **Switch**                       | `.ui-switch` (CSS built) + toggle widgets                   | Partial                  | Chunk 7      |
| **Text Field**                   | `.field` / `.field__input` (Auth, Cart, Search, Newsletter) | **Done**                 | Chunk 0 / 1  |
| **Transfer List**                | `.ui-transfer-list` (Custom Bundle / Gift Box builder)      | Planned                  | Chunk 7      |
| **Toggle Button**                | Variant buttons (`aria-pressed`), Wishlist heart toggle     | **Done**                 | Chunk 4      |

### B. Data Display (9 Components)

| Component      | Implementation                                          | Status   | Target Chunk |
| :------------- | :------------------------------------------------------ | :------- | :----------- |
| **Avatar**     | `.ui-avatar` (CSS built)                                | Partial  | Chunk 7      |
| **Badge**      | `snippets/product-badges.liquid` + `.cart-count-bubble` | **Done** | Chunk 0      |
| **Chip**       | `.filter-chip` + `.ui-chip`                             | **Done** | Chunk 0 / 1  |
| **Divider**    | `blocks/divider.liquid` + `sections/divider.liquid`     | **Done** | Chunk 0      |
| **Icons**      | `snippets/icon-system.liquid` (29 inline SVG icons)     | **Done** | Chunk 0–2    |
| **List**       | Nav lists, Mega menu, Footer links, Mobile menu         | **Done** | Chunk 0–2    |
| **Table**      | `.ui-table` (used in `main-account`, `main-order`)      | **Done** | Chunk 1      |
| **Tooltip**    | `.ui-tooltip` (CSS built)                               | Partial  | Chunk 7      |
| **Typography** | Fluid `clamp()` H1–H6, scaling, uppercase, 3 fonts      | **Done** | Chunk 0      |

### C. Feedback (6 Components)

| Component            | Implementation                                         | Status                                | Target Chunk |
| :------------------- | :----------------------------------------------------- | :------------------------------------ | :----------- |
| **Alert**            | `snippets/ui-alert.liquid` + `.ui-alert`               | **Done**                              | Chunk 1      |
| **Backdrop**         | Modal/Drawer/Search overlays                           | **Done**                              | Chunk 0–1    |
| **Dialog**           | `quick-view`, Size Guide, Promo/Age modals             | **Partial (Quick View & Size Guide)** | Chunk 5 / 8  |
| **Progress**         | `.ui-progress` + `loading-spinner` + Free Shipping Bar | **Done**                              | Chunk 3      |
| **Skeleton**         | `snippets/skeleton-loader.liquid`                      | **Done**                              | Chunk 0      |
| **Snackbar / Toast** | `snippets/ui-toast.liquid` + `$store.toast`            | **Done**                              | Chunk 1      |

### D. Surfaces (4 Components)

| Component     | Implementation                                                         | Status   | Target Chunk |
| :------------ | :--------------------------------------------------------------------- | :------- | :----------- |
| **Accordion** | `sections/faq.liquid` + `blocks/accordion.liquid` + PDP tabs           | **Done** | Chunk 0      |
| **App Bar**   | `sections/header.liquid` (3 variants + scroll-up) + `announcement-bar` | **Done** | Chunk 2      |
| **Card**      | `card-product` (3 variants) + `card-collection` (3 variants)           | **Done** | Chunk 0 / 2  |
| **Paper**     | `.ui-paper` (used in Auth, Account, Password pages)                    | **Done** | Chunk 1      |

### E. Navigation (9 Components)

| Component             | Implementation                                               | Status   | Target Chunk |
| :-------------------- | :----------------------------------------------------------- | :------- | :----------- |
| **Bottom Navigation** | `sections/mobile-bottom-nav.liquid`                          | **Done** | Chunk 2      |
| **Breadcrumbs**       | `snippets/breadcrumbs.liquid` + JSON-LD                      | **Done** | Chunk 0      |
| **Drawer**            | `cart-drawer`, `mobile-menu`, `collection-filters`           | **Done** | Chunk 0      |
| **Link**              | Nav, Footer, RTE links                                       | **Done** | Chunk 0      |
| **Menu & Menubar**    | `snippets/mega-menu.liquid` (`dropdown` + `full-width`)      | **Done** | Chunk 2      |
| **Pagination**        | `snippets/pagination.liquid` (Numbered, Load-More, Infinite) | **Done** | Chunk 6      |
| **Speed Dial**        | `.ui-speed-dial` mobile quick actions                        | Planned  | Chunk 7      |
| **Stepper**           | `.ui-stepper` (Guided Quiz & Bundle Builder)                 | Planned  | Chunk 7 / 8  |
| **Tabs**              | `sections/product-tabs.liquid` (+ `blocks/tabs.liquid`)      | Partial  | Chunk 7      |

### F. Layout (5 Components)

| Component      | Implementation                                                   | Status   | Target Chunk |
| :------------- | :--------------------------------------------------------------- | :------- | :----------- |
| **Box**        | `blocks/group.liquid`                                            | **Done** | Chunk 0      |
| **Container**  | `.page-width`, `.narrow-width`, `.full-width`                    | **Done** | Chunk 0      |
| **Grid**       | `.grid-products`, `.multicolumn__grid`, `.custom-blocks__layout` | **Done** | Chunk 0      |
| **Stack**      | `.theme-block-group--column` / `--row`                           | **Done** | Chunk 0      |
| **Image List** | Product Gallery (`stacked-grid`), `lookbook` / UGC gallery       | Partial  | Chunk 8      |

### G. Utilities (9 Components)

| Utility                   | Implementation                                               | Status   | Target Chunk |
| :------------------------ | :----------------------------------------------------------- | :------- | :----------- |
| **Click-Away Listener**   | Alpine `@click.outside` (used in `cart-popover`)             | **Done** | Chunk 2      |
| **CSS Baseline**          | `reset.css` + `typography.css` + `accessibility.css`         | **Done** | Chunk 0      |
| **InitColorSchemeScript** | Inline `<head>` script in `theme.liquid` & `password.liquid` | **Done** | Chunk 1      |
| **Modal & Portal**        | `#modal-portal` + `quick-view-modal`                         | **Done** | Chunk 1      |
| **No SSR / Client Guard** | `.no-js` → `.js`, `x-cloak`, client hydrators                | **Done** | Chunk 0      |
| **Popover & Popper**      | `.ui-popover` + `snippets/cart-popover.liquid`               | **Done** | Chunk 2      |
| **Textarea Autosize**     | `x-autosize` directive for Cart Note & Contact Form          | **Done** | Chunk 3      |
| **Transitions**           | `motion.css` + Alpine `x-transition` + scroll reveal         | Partial  | Chunk 9      |
| **Media Query Observer**  | `window.__theme.mq(query)`                                   | **Done** | Chunk 1      |

### H. Advanced Data & Commerce Modules ("MUI X" Equivalents)

| Module                  | Storefront Feature                                               | Status                  | Target Chunk |
| :---------------------- | :--------------------------------------------------------------- | :---------------------- | :----------- |
| **Data Grid**           | `sections/quick-order-grid.liquid` (B2B bulk order matrix)       | Planned                 | Chunk 8      |
| **Date & Time Pickers** | Cart Delivery Date & Pickup Slot Picker (+ Countdown in Chunk 7) | **Partial (Cart Done)** | Chunk 3 / 7  |
| **Charts**              | Rating Breakdown (`5★ → 1★`) + Fit Scale / Eco Meter             | **Done**                | Chunk 5      |
| **Tree View**           | `snippets/tree-view.liquid` Nested Category Explorer             | **Done**                | Chunk 6      |

---

## 7. Shopify Latest Docs, App Ecosystem & Support Standards

### Platform & App Compatibility

- **App Blocks (`"@app"`):** Supported in `main-product`, `footer`, `custom-blocks` (**Done**); expand to `main-cart` and `main-collection` (Chunk 3 / 6).
- **Theme Editor Live Re-Init (`shopify:section:load`):** Implemented in `scripts/alpine-init.ts` (**Done**).
- **Standardized JS Events:** `window.__theme.on` / `emit` + `cart:added` implemented (**Done**); add `cart:updated` & `variant:change` consistently (Chunk 3 / 5).
- **Shopify Markets & Native Commerce:**
  - Localization selector (`localization` form) & `Follow on Shop` (**Done**, Chunk 2)
  - Subscriptions (`selling_plan_groups`), Bundles (`item_components`), Shop Pay (`payment_terms`), Native Swatches (`value.swatch`), Gift Card Recipient Form (Chunk 3 / 5)

### Theme Store & Support Compliance

- **Zero Inline JS Handlers (`onclick` / `onchange`):** **Done** (Chunk 1).
- **No External CDNs:** **Done** (self-bundled CSS/JS via `postcss` + `esbuild`, fonts via Shopify `font_picker`).
- **Required Templates:** `index`, `product`, `collection`, `cart`, `page`, `blog`, `article`, `search`, `404`, `list-collections`, `gift_card`, `password`, and all 7 `customers/*` templates (**Done**, Chunk 1).
- **Theme Check Cleanliness:** Currently **113 files, 0 errors, 2 warnings** (`seo-meta.liquid` warnings targeted in Chunk 12).
- **Git & Commit Policy:** After each completed chunk, run `npm run build`, `npm run lint`, and `npm test`, verify in Light + Dark modes, and commit using Conventional Commits (`feat:`, `fix:`, `docs:`).

---

## 8. Fluid & Proportional Responsive Design Standard (`320px` → `2000px+`)

Every section, grid, header, modal, and component must look intentional and balanced from **very small mobile (`320px`)** up to **ultra-wide (`2000px–2560px`)**—following mobile-first CSS while scaling **proportionally** across desktop viewports so an `800px` screen keeps the same clean layout rhythm as a `2000px` screen (scaled down cleanly, never cramped or broken).

### A. Core Responsive Principles

1. **Mobile-First Base (`320px` – `767px`):**
   - Single-column editorial stacks and 2-column compact product grids (`minmax(0, 1fr)` so long words/prices never force horizontal overflow).
   - Minimum `44×44px` interactive tap targets, bottom mobile navigation bar, and drawer-based filters/menus.
   - Zero horizontal scroll (`overflow-x: clip` on outer wrappers; responsive `min(92vw, ...)` on drawers/modals).
2. **Proportional `800px` ↔ `2000px+` Scaling (No Awkward Breakpoint Jumps):**
   - **Fluid Container & Gutters:** `.page-width` uses `width: 100%; max-width: var(--page-width); padding-inline: clamp(1rem, 3vw, 2.5rem);` (supporting `1000px` up to `1920px` ultra-wide in Theme Settings).
   - **Fluid `clamp()` Typography, Gaps & Spacing:** Scale headings, section padding (`clamp(2rem, 5vw, var(--section-spacing))`), grid gaps (`clamp(1rem, 2vw, 2.5rem)`), and hero/banner heights (`clamp(340px, 45vw, 720px)`) continuously with viewport width (`vw`) so the whole layout **proportionally scales down from `2000px` to `800px`** with identical visual balance.
   - **Proportional Multi-Column Layouts:** Use `minmax(0, 1fr)` and `auto-fit` / proportional `fr` tracks (e.g., Header `1fr auto 1fr`, Collection `clamp(210px, 22vw, 280px) 1fr`, PDP `1fr 1fr`, Cart `1.5fr 1fr`) so sidebars, nav links, and 2–4 column grids fit cleanly at `800px` without wrapping awkwardly or clipping.
   - **Container Queries (`@container`):** Product cards, collection cards, and theme block groups adapt font size & padding to their **own container width**, not just screen width.
3. **5-Viewport QA Matrix (Required Before Public Release):**
   - `320px` (Small mobile — no text clipping, no overflow, clean 1–2 col fit)
   - `390px` (Standard mobile — thumb-friendly bottom nav, drawers, sticky ATC)
   - `800px` (Compact tablet/laptop — proportional scaled desktop layout, clean nav & sidebars)
   - `1280px–1440px` (Standard desktop — primary design baseline)
   - `2000px–2560px` (Ultra-wide — crisp max-width framing, full-bleed heroes stay balanced, no stretched text lines)
