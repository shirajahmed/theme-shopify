# Coding Standards

## Liquid

- Use `{% render %}` not `{% include %}` — render is scoped, prevents variable pollution
- Always `| escape` user-generated content in HTML attributes
- Use `| strip_html` before `| truncate` for descriptions
- Assign variables with `{%- liquid -%}` blocks for cleaner templates
- Use `{%- -%}` (dash tags) to strip whitespace in output-heavy snippets
- Limit loops: always use `limit:` when iterating large collections
- Never use `collections.all` — too slow for large stores

## HTML

- One `<h1>` per page
- Semantic elements: `<main>`, `<nav>`, `<header>`, `<footer>`, `<article>`, `<section>`
- `<section>` must have an accessible name (`aria-labelledby` or `aria-label`)
- Self-closing tags for void elements: `<img>`, `<input>`, `<br>`, `<hr>`
- Boolean attributes without values: `disabled`, `required`, `checked`

## CSS

- Use CSS custom properties for all design tokens
- BEM-inspired naming: `.block__element--modifier`
- No `!important` except in utility classes
- Mobile-first media queries
- Use `clamp()` for fluid typography
- Use `aspect-ratio` on image containers (prevents CLS)
- Logical properties where appropriate: `margin-inline`, `padding-block`

## JavaScript / TypeScript

- `const` by default, `let` when reassignment needed, never `var`
- Arrow functions for callbacks
- Async/await over `.then()` chains
- No `console.log` in production (use `console.warn`/`console.error`)
- Type all function parameters and return values
- Export named functions, not default exports (easier to tree-shake)
- Clean up event listeners and observers when elements are removed

## File Naming

- Sections: `kebab-case.liquid` (e.g., `hero-banner.liquid`)
- Snippets: `kebab-case.liquid` (e.g., `card-product.liquid`)
- Scripts: `kebab-case.ts` matching section name
- CSS: `kebab-case.css` matching component name

## Git Commits

Follow Conventional Commits:

```
feat: add product tabs section
fix: correct CLS on hero banner image
perf: lazy load below-fold images
a11y: add focus trap to cart drawer
docs: update SEO strategy guide
```
