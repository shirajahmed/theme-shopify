# Development Workflow

## Prerequisites

- Node.js 18+
- Shopify CLI 3.x (`npm install -g @shopify/cli @shopify/theme`)
- A Shopify Partner account and development store

## Initial Setup

```bash
# 1. Clone the repository
git clone <repo-url>
cd theme-shopify

# 2. Install dependencies
npm install

# 3. Copy environment config
cp .env.example .env
# Edit .env with your store URL

# 4. Install Husky hooks
npm run prepare

# 5. Authenticate with Shopify
shopify auth login
```

## Daily Development

```bash
# Terminal 1: Start Shopify dev server (hot reload)
npm run dev

# Terminal 2: Watch CSS changes
npm run build:css:watch

# Terminal 3: Watch JS changes (optional — only needed when editing scripts/)
npm run build:js:watch
```

The `shopify theme dev` command:

- Syncs file changes to your development store in real time
- Provides a preview URL with hot reload
- Does NOT require a build step for Liquid changes

## Build for Production

```bash
# Build all assets (CSS + JS, minified)
npm run build

# Push to a specific theme
npm run push
```

## Linting

```bash
# Run all linters
npm run lint

# Fix auto-fixable issues
npm run lint:js -- --fix
npm run lint:css -- --fix

# Format all files
npm run format
```

## Pre-commit Hooks

Husky runs `lint-staged` before every commit:

- JS/TS files: ESLint + Prettier
- CSS files: Stylelint + Prettier
- JSON/MD files: Prettier

This prevents committing broken or unformatted code.

## Theme Check

```bash
# Run Shopify's official theme linter
npm run check
# or
shopify theme check
```

Theme Check validates:

- Liquid syntax errors
- Missing required files
- Accessibility issues
- Performance anti-patterns
- Deprecated Liquid filters

## Environment Variables

| Variable            | Description                                     |
| ------------------- | ----------------------------------------------- |
| `SHOPIFY_STORE`     | Your store URL (e.g., `my-store.myshopify.com`) |
| `SHOPIFY_THEME_ID`  | Target theme ID for push/pull                   |
| `SHOPIFY_CLI_TOKEN` | Auth token for CI/CD (headless auth)            |

## Branch Strategy

```
main          — production-ready code
develop       — integration branch
feature/*     — feature branches
fix/*         — bug fix branches
```

Never push directly to `main`. Use PRs with review.
