# Theme Publishing, Versioning & Commercial Playbook

> Practical guide for publishing, versioning, pricing, demoing, and supporting **Apex Base** across 100+ merchant stores.

---

## 1. Versioning Strategy (`MAJOR.MINOR.PATCH`)

Track your version in **two places**:

1. **`config/settings_schema.json`** → `theme_info.theme_version` (shown inside every merchant's Shopify Admin).
2. **Git tags & `CHANGELOG.md`** → e.g. `v1.0.0`, `v1.1.0`, `v1.1.1`.

| Bump                | Example | What Goes In It                                                       | Merchant Impact                |
| :------------------ | :------ | :-------------------------------------------------------------------- | :----------------------------- |
| **PATCH** (`1.0.x`) | `1.0.1` | Bug fixes, CSS/a11y fixes, Theme Check fixes                          | Safe drop-in update            |
| **MINOR** (`1.x.0`) | `1.1.0` | New sections, new blocks, new settings/variants (backward-compatible) | Settings & templates preserved |
| **MAJOR** (`x.0.0`) | `2.0.0` | Breaking schema changes, renamed setting IDs, restructured templates  | Requires migration notes       |

**Rule:** Never rename or delete an existing setting `id` in a `MINOR`/`PATCH` release — merchants' saved values in `config/settings_data.json` and `templates/*.json` depend on those IDs.

---

## 2. How 100+ Merchants Receive Updates

### A. Official Shopify Theme Store (Recommended for scale)

- You submit the new ZIP version to Shopify Partners. Once approved, **Shopify notifies all installed merchants** inside **Admin → Online Store → Themes**.
- Merchants click **Add to theme library** to download the updated version.
- Shopify **automatically copies over**:
  - `config/settings_data.json`
  - `templates/*.json`
  - `sections/*-group.json`
- Merchants preview the updated copy, then click **Publish**.
- _Note:_ Shopify **never silently auto-overwrites** a live theme, because merchants or apps may have edited code directly. If a store has custom code edits, they port only their custom snippets/CSS (using your `custom-*` file naming convention).

### B. Direct / Agency Clients (Private Repo or ZIP)

- Keep one clean **base branch** (`main`) containing the core theme.
- Create one branch or private fork per client (`client/acme-store`) for custom changes.
- When you release `v1.1.0` on `main`, merge/rebase `main` into each client branch, test on a staging duplicate theme, and push with `shopify theme push`.
- Keep client overrides in update-safe files (`custom-*.liquid`, `custom.css`, `settings.custom_css`).

### Recommended Release Cadence

- **Monthly / as needed:** `PATCH` bug & compatibility fixes.
- **Quarterly:** `MINOR` feature drops (new sections, block variants, conversion tools).
- **Yearly:** `MAJOR` refresh (new presets, major UX upgrades, latest Shopify OS features).

---

## 3. Pricing Model: One-Time vs Subscription

### Important Shopify Theme Store Rule

- Themes sold on the **Shopify Theme Store** are strictly **one-time purchases per store** (typically **$180–$400+**; most modern OS 2.0 themes launch around **$240–$320**).
- You **cannot** charge a recurring monthly subscription for a Theme Store theme itself.

### How to Earn Both One-Time + Recurring Revenue

| Revenue Stream                       | Model                                                                                  | What to Include                                                                                                                                                                                                                          |
| :----------------------------------- | :------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Core Theme (Starter / Free)**      | Free (optional lead magnet on GitHub / landing page)                                   | Basic OS 2.0 layout, standard header/footer, simple product/collection/cart pages                                                                                                                                                        |
| **Full Commercial Theme**            | **One-time** ($240–$320 per store on Theme Store, or license on Gumroad/Lemon Squeezy) | All section & block variants, advanced AJAX cart (discounts, upsells, conditional gift/delivery), B2B quantity rules & volume pricing, Quick Order Grid, Wishlists, multi-currency/multi-language, presets, lifetime minor/patch updates |
| **Companion App**                    | **Recurring SaaS** ($9–$49/mo via Shopify Billing API)                                 | Cloud-synced wishlists across devices, AI shopping assistant proxy, back-in-stock email/SMS alerts, advanced analytics                                                                                                                   |
| **Agency Customization / Care Plan** | **One-time project or Monthly retainer** ($99–$499/mo)                                 | Custom sections, ERP/app integrations, bespoke brand styling, priority bug fixes, managed yearly upgrades                                                                                                                                |

---

## 4. Demo Store vs Boilerplate on Install

### How Real Commercial Themes Do It

1. **One Public Demo Store (per preset if desired):**
   - Create a dedicated Shopify Development Store loaded with realistic sample products, collections, photography, blogs, policies, and configured menus.
   - Link it from your Theme Store listing and `theme_info.theme_documentation_url`.
   - **Never** commit demo products/data into the theme ZIP (Shopify only stores theme code, not catalog data).
2. **Clean Boilerplate on Install:**
   - When a merchant installs your theme on a new/empty store, Shopify installs your:
     - `config/settings_data.json` (`current` defaults + `presets` like `Mono Studio`, `Editorial Luxury`, `Modern Tech`, `Organic Minimal`)
     - `templates/*.json` (pre-arranged Home, Product, Collection, Cart, About, Contact, FAQ, Policy, Wishlist)
     - `sections/*-group.json` (Header, Footer, Overlay groups)
   - Every section falls back gracefully to **Shopify placeholder SVGs** and clean default copy so the layout looks balanced even before products are uploaded.
   - Internal dev/demo templates (`templates/page.demo-*.json`) and `show_demo_menu` are removed before packaging (already cleaned up in this repo).

---

## 5. Pre-Release Checklist (Every New Version)

1. Bump `theme_version` in `config/settings_schema.json` and update `CHANGELOG.md`.
2. Run full checks:
   ```powershell
   npm run build
   npm run lint:js
   npm run lint:css
   npm run lint:liquid
   npm test
   ```
3. Verify on a fresh **empty** dev store (checks boilerplate & placeholders) and a **populated** demo store (checks variants, filters, cart, checkout, mobile, dark mode, RTL).
4. Tag release in Git (`vX.Y.Z`) and build the clean ZIP (`shopify theme package`).
5. Publish release notes highlighting: **Added**, **Fixed**, **Changed**, and **Migration Notes** (for any `MAJOR` bump).
