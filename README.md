# Apex — Premium Shopify Theme

A production-grade Shopify theme built for the Shopify Theme Store. Designed to compete with Dawn, Prestige, Impulse, and Motion.

## Features

- **Online Store 2.0** — JSON templates, section groups, app blocks
- **Core Web Vitals optimized** — LCP < 2.5s, CLS < 0.1, INP < 200ms
- **Alpine.js** — ~15kb reactive UI, no heavy frameworks
- **TailwindCSS** — utility-first, purged CSS
- **TypeScript** — type-safe scripts compiled with esbuild
- **WCAG 2.1 AA** — accessibility by default
- **SEO ready** — JSON-LD schema, OpenGraph, semantic HTML

## Quick Start

```bash
npm install
cp .env.example .env
# Edit .env with your store URL
npm run dev
```

See [docs/DEVELOPMENT_WORKFLOW.md](docs/DEVELOPMENT_WORKFLOW.md) for full setup.

## Documentation

| Document                                                                        | Description                        |
| ------------------------------------------------------------------------------- | ---------------------------------- |
| [MASTER_PRODUCTION_ROADMAP.md](docs/MASTER_PRODUCTION_ROADMAP.md)               | Full market release & feature plan |
| [THEME_ARCHITECTURE.md](docs/THEME_ARCHITECTURE.md)                             | Architecture overview              |
| [CORE_WEB_VITALS_STRATEGY.md](docs/CORE_WEB_VITALS_STRATEGY.md)                 | Performance strategy               |
| [SEO_STRATEGY.md](docs/SEO_STRATEGY.md)                                         | SEO implementation                 |
| [ACCESSIBILITY_GUIDE.md](docs/ACCESSIBILITY_GUIDE.md)                           | WCAG compliance guide              |
| [PERFORMANCE_GUIDE.md](docs/PERFORMANCE_GUIDE.md)                               | Performance optimization           |
| [COMPONENT_GUIDELINES.md](docs/COMPONENT_GUIDELINES.md)                         | Component patterns                 |
| [SECTION_GUIDELINES.md](docs/SECTION_GUIDELINES.md)                             | Section architecture               |
| [CODING_STANDARDS.md](docs/CODING_STANDARDS.md)                                 | Code style guide                   |
| [SHOPIFY_THEME_STORE_REQUIREMENTS.md](docs/SHOPIFY_THEME_STORE_REQUIREMENTS.md) | Store submission guide             |
| [DEVELOPMENT_WORKFLOW.md](docs/DEVELOPMENT_WORKFLOW.md)                         | Dev setup & workflow               |
| [DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md)                                 | Deployment process                 |
| [RESPONSIVE_DESIGN_GUIDE.md](docs/RESPONSIVE_DESIGN_GUIDE.md)                   | Responsive patterns                |
| [IMAGE_OPTIMIZATION_GUIDE.md](docs/IMAGE_OPTIMIZATION_GUIDE.md)                 | Image best practices               |
| [ASSET_LOADING_STRATEGY.md](docs/ASSET_LOADING_STRATEGY.md)                     | JS/CSS loading strategy            |

## Tech Stack

- Shopify CLI 3.x
- Liquid
- Alpine.js 3.x
- TailwindCSS 3.x
- TypeScript 5.x
- esbuild
- Prettier + ESLint + Stylelint
- Husky + lint-staged

## Performance Targets

| Metric              | Target         |
| ------------------- | -------------- |
| Lighthouse (mobile) | 90+            |
| LCP                 | < 2.5s         |
| CLS                 | < 0.1          |
| INP                 | < 200ms        |
| JS bundle (total)   | < 50kb gzipped |
| CSS bundle          | < 30kb gzipped |

## License

Commercial — see LICENSE file.
