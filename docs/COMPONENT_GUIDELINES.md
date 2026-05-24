# Component Guidelines

## Snippet vs Section

| Use a **snippet** when    | Use a **section** when                    |
| ------------------------- | ----------------------------------------- |
| Reused in multiple places | Appears once per page area                |
| No theme editor settings  | Has merchant-configurable settings        |
| Pure rendering logic      | Has interactive state or blocks           |
| Called with `render`      | Added via template JSON or section groups |

## Snippet Contract

Every snippet must document its parameters at the top:

```liquid
{%- comment -%}
  Snippet: card-product

  Parameters:
    product (required) — Shopify product object
    show_quick_add (optional, default: false) — show quick add button
    show_vendor (optional, default: false) — show vendor name
    lazy (optional, default: 'lazy') — image loading strategy
{%- endcomment -%}
```

## Section Schema Guidelines

- Every setting must have a `label` and sensible `default`
- Group related settings with `header` type separators
- Limit blocks to a reasonable maximum (e.g., 12 products, 6 testimonials)
- Always include at least one `preset` so the section appears in theme editor
- Use `"tag": "section"` to render semantic `<section>` element

## Alpine.js Component Pattern

Keep Alpine state co-located with the HTML it controls:

```liquid
<div x-data="{ open: false }">
  <button @click="open = true">Open</button>
  <div x-show="open">Content</div>
</div>
```

For complex components, define data in `alpine-init.ts`:

```typescript
Alpine.data('cartDrawer', () => ({
  open: false,
  // ...
}));
```

Then reference in Liquid:

```liquid
<div x-data="cartDrawer">
```

## Card Components

All card components (`card-product`, `card-collection`) must:

- Use `<article>` element with `aria-label`
- Have explicit `aspect-ratio` on image container (prevents CLS)
- Support hover state via CSS only (no JS)
- Include a visible focus state on the primary link
