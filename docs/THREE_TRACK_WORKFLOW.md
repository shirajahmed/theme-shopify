# Three-Track Workflow: Core Boilerplate, Demo Store & Client Stores

This guide defines how to manage **one clean codebase** across three tracks without losing customizations or mixing client code into your core product.

---

## The 3 Tracks at a Glance

```mermaid
flowchart LR
    CORE["1. Core Boilerplate (main branch)"] --> DEMO["2. Demo Store (demo branch)"]
    CORE --> C1["3. Client A (client/acme)"]
    CORE --> C2["3. Client B (client/nova)"]
```

| Track                          | Branch          | Shopify Store                                | Purpose                                                                                 | What Lives Here                                                                                                          |
| :----------------------------- | :-------------- | :------------------------------------------- | :-------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------- |
| **1. Core / Base Boilerplate** | `main`          | Fresh empty dev store (for testing installs) | Single source of truth for **all** bug fixes, features, and Theme Store packages        | Clean OS 2.0 sections, blocks, snippets, tokens, presets, placeholder SVGs — **zero** client code, **zero** demo content |
| **2. Live Demo Store**         | `demo`          | Public Partner demo store                    | Showcases the theme with real photos, products, reviews, policies, and configured menus | Merges from `main` + demo-only `settings_data.json` / `templates/*.json` / optional showcase tweaks                      |
| **3. Specific Client**         | `client/<name>` | Client's staging + live Shopify store        | Custom brand setup for one paying client                                                | Merges from `main` + client-specific `custom-*.liquid`, `custom.css`, `settings_data.json`, `templates/*.json`           |

---

## Golden Rule: Which One to Update First?

Always update **from the top down**:

1. **Bug fix or feature every store should have** → Update **`main` (Core Boilerplate) FIRST**.
   - Test, build, lint, Theme Check, commit, and tag (e.g. `v1.0.1`).
   - Then merge `main` into `demo` and push to the Demo Store.
   - Then merge `main` into `client/<name>` and push to each client's **staging** theme (test → publish).
2. **Demo-only photography, text, or showcase layout** → Update **`demo` ONLY** (never merge `demo` back into `main`).
3. **One client's private custom feature or brand styling** → Update **`client/<name>` ONLY** inside update-safe `custom-*` files (never merge `client/<name>` back into `main` unless you generalize it as a theme setting/feature for everyone).

---

## Initial Setup Commands (One-Time)

```powershell
# 1. Tag your clean Core Boilerplate baseline as v1.0.0
git add .
git commit -m "chore(release): v1.0.0 initial production baseline"
git tag -a v1.0.0 -m "Apex Base v1.0.0"
git push origin main --tags

# 2. Create the Demo branch from main
git checkout -b demo
git push -u origin demo

# 3. Return to main
git checkout main
```

### Creating a New Client Branch

```powershell
git checkout main
git pull origin main
git checkout -b client/acme-store
git push -u origin client/acme-store
```

---

## Update-Safe Naming Convention (For Client Stores)

Keep **core files untouched** on client branches whenever possible:

- New client sections: `sections/custom-<name>.liquid`
- New client snippets: `snippets/custom-<name>.liquid`
- New client styles: `styles/custom/custom-<name>.css` (or **Theme Settings → Custom CSS**)
- New client scripts: `scripts/custom/custom-<name>.ts`
- Client colors/fonts/sections layout: saved in `config/settings_data.json` and `templates/*.json`

This guarantees that when you merge future `main` updates (`v1.1.0`, `v1.2.0`), conflicts stay near **zero**.

---

## How to Propagate an Update (`main` → `demo` → `client/<name>`)

### Step 1: Update & Release Core (`main`)

```powershell
git checkout main
# Make feature or bug fix, bump theme_version in config/settings_schema.json & package.json
npm run build
npm run lint:js
npm run lint:css
npm run lint:liquid
npm test

git add .
git commit -m "feat: <describe change>"
git tag -a v1.1.0 -m "Release v1.1.0"
git push origin main --tags
```

### Step 2: Update Demo Store (`demo`)

```powershell
git checkout demo
git merge main
npx shopify theme push --store=your-demo-store.myshopify.com --unpublished
# Preview in Shopify Admin → verify → publish
git push origin demo
```

### Step 3: Update a Specific Client (`client/acme-store`)

```powershell
git checkout client/acme-store
# First pull any Theme Editor changes the client made in Shopify Admin:
npx shopify theme pull --store=acme-store.myshopify.com --only=config/settings_data.json --only=templates/*.json
git add config/settings_data.json templates/
git commit -m "chore: sync client theme editor settings"

# Now merge Core update cleanly:
git merge main
npm run build
npm run lint:liquid

# Push to an UNPUBLISHED staging theme first — never straight to live!
npx shopify theme push --store=acme-store.myshopify.com --unpublished
# Verify cart, checkout, PDP, collection, mobile → then publish in Admin
git push origin client/acme-store
```

---

## Quick Decision Matrix

| Change Type                           | Edit Where?     | Merge Where?                     |
| :------------------------------------ | :-------------- | :------------------------------- |
| Security / bug fix / Theme Check fix  | `main`          | → `demo`, → every `client/*`     |
| New reusable section or block variant | `main`          | → `demo`, → clients who want it  |
| Demo banner image / sample menu       | `demo`          | Nowhere (stays on `demo`)        |
| Client-only logo / copy / ERP snippet | `client/<name>` | Nowhere (stays on client branch) |
| Packaging ZIP for Theme Store         | `main`          | `shopify theme package`          |
