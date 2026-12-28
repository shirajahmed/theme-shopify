# Apex Demo Store Import Guide

Everything in `demo-kit/` lives on the **`demo` branch** only — keeping your `base` boilerplate clean for Theme Store submission.

## Step-by-Step Import Order

### 1. Upload Demo Images

1. Go to **Shopify Admin → Content → Files → Upload files**.
2. Upload every image in `demo-kit/images/`:
   - `hero-banner.jpg`
   - `product-wool-overcoat.jpg`
   - `product-merino-knit.jpg`
   - `product-leather-tote.jpg`
   - `product-ceramic-vessel.jpg`
   - `blog-capsule-wardrobe.jpg`
3. Copy each uploaded file's CDN URL (`https://cdn.shopify.com/...`) if you want images attached automatically during CSV import, **or** attach them directly in the product editor after importing.

### 2. Import Products

1. Go to **Shopify Admin → Products → Import**.
2. Select [`demo-kit/products.csv`](./products.csv).
3. _(Optional)_ Paste the Shopify CDN image URLs into the `Image Src` column before importing.
4. Click **Upload and preview → Import products**.
   - Imports **12 products** with Color/Size variants, compare-at sale prices, SKUs, inventory, a **Pre-order** item (`Minimal Leather Derby Boot`), **Gift wrap** tags, and a **Digital Gift Card**.

### 3. Create Smart Collections

Follow [`demo-kit/COLLECTIONS_AND_MENUS.md`](./COLLECTIONS_AND_MENUS.md) → Section 1 (**Automated Collections**). Because rules match the exact `Product tag` / `Product type` values in `products.csv`, every collection fills automatically.

### 4. Configure Mega Menu & Footer Menus

Follow [`demo-kit/COLLECTIONS_AND_MENUS.md`](./COLLECTIONS_AND_MENUS.md) → Sections 2 & 3:

- Set **Header → Mega menu style** to **`Full width`**.
- Add two **Mega menu promo tile** blocks targeting `Shop`.

### 5. Create Blog Posts & Pages

Copy from [`demo-kit/BLOG_POSTS_AND_PAGES.md`](./BLOG_POSTS_AND_PAGES.md):

- Blog **`Journal`** with 3 editorial articles.
- Pages: **`About`**, **`Contact`** (assign `contact` template), **`FAQ`**, **`Size Guide`**.

### 6. Set Policies & Markets (Optional)

- **Settings → Policies:** Generate or add Refund, Privacy, Terms of Service, and Shipping policies.
- **Settings → Languages:** Add Hindi (`hi`) if showcasing multi-language.
- **Settings → Markets:** Enable India (`INR`) and International (`USD`) if showcasing multi-currency.

### 7. Push `demo` Branch to Your Demo Store

```powershell
git checkout demo
shopify theme push --store=YOUR-DEMO-STORE.myshopify.com
```

Then open the **Theme Editor** to pick `hero-banner.jpg` for the Hero Banner, select your new `Journal` blog for Featured Blog, and configure your homepage collections.
