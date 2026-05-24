# Theme Architecture

## Overview

**Apex** is a premium Shopify theme built on Online Store 2.0 architecture, targeting the Shopify Theme Store. It is designed to compete with Dawn, Prestige, Impulse, and Motion.

## Core Principles

1. **Performance first** — every architectural decision is evaluated against Core Web Vitals impact
2. **Minimal JS** — Alpine.js (~15kb) for interactivity, no heavy frameworks
3. **Section everywhere** — all sections support section groups and app blocks
4. **Merchant flexibility** — deep customization without code changes
5. **Accessibility by default** — WCAG 2.1 AA compliance is non-negotiable

## Directory Structure

```
theme-shopify/
├── assets/              # Compiled CSS/JS output (gitignored, build artifacts)
├── config/
│   ├── settings_schema.json   # Theme editor settings definition
│   └── settings_data.json     # Default settings values
├── layout/
│   ├── theme.liquid           # Main layout — all pages
│   └── password.liquid        # Password page layout
├── locales/
│   ├── en.default.json        # English translations (required)
│   └── fr.json                # French translations (example)
├── sections/                  # OS2.0 sections — each has schema
├── snippets/                  # Reusable Liquid partials
├── templates/                 # JSON templates (OS2.0)
├── styles/                    # Source CSS (compiled to assets/)
│   ├── theme.css              # Entry point
│   ├── base/                  # Reset, typography, accessibility
│   ├── tokens/                # CSS custom properties (design tokens)
│   ├── components/            # UI component styles
│   └── utilities/             # Layout and helper utilities
├── scripts/                   # TypeScript source (compiled to assets/)
│   ├── theme.ts               # Global entry point
│   ├── alpine-init.ts         # Alpine.js initialization
│   ├── utils/                 # Shared utilities
│   └── types/                 # TypeScript type definitions
└── docs/                      # This documentation
```

## Technology Decisions

### Liquid

Shopify's native templating language. No alternative — required for Shopify themes.

### Alpine.js

- **Why**: ~15kb gzipped, declarative, works natively with Liquid-rendered HTML
- **Why not React/Vue**: No virtual DOM overhead, no hydration cost, no build complexity for templates
- **Why not vanilla JS only**: Alpine provides reactive state management that would require significant boilerplate otherwise

### TailwindCSS

- **Why**: Utility-first eliminates unused CSS via purging, design tokens in config
- **Why not SCSS**: Tailwind's purging produces smaller final CSS; utilities reduce naming overhead
- **Caveat**: Tailwind utilities are compile-time. Runtime merchant customization uses CSS custom properties

### esbuild

- **Why**: 10-100x faster than webpack, native TypeScript support, zero config
- **Why not Vite**: Vite's dev server doesn't integrate with Shopify CLI's hot reload; esbuild is simpler for this use case

### TypeScript

- **Why**: Type safety catches bugs at compile time, better IDE support, self-documenting code
- **Scope**: Scripts only — Liquid templates remain plain Liquid

## Section Architecture

Every section follows this pattern:

1. Liquid template with semantic HTML
2. Alpine.js `x-data` for interactive state (inline, co-located)
3. JSON schema for theme editor settings
4. Section-specific JS bundle loaded with `defer` only when section is present

## Design Token System

Tokens flow: `settings_schema.json` → `css-variables snippet` → CSS custom properties → Tailwind config references

This means:

- Merchants change colors in theme editor → CSS vars update instantly
- Tailwind utilities reference CSS vars → no recompile needed for color changes
- All spacing/typography scales from a single source of truth

## App Block Compatibility

All sections include `"blocks": [{ "type": "@app" }]` support (to be added during implementation). This allows Shopify apps to inject content into sections without theme code changes.
