# Section Guidelines

## Section Anatomy

Every section must have:

1. Liquid template with semantic HTML
2. JSON schema with `name`, `tag`, `settings`, and `presets`
3. Meaningful default values for all settings
4. At least one preset

## Schema Requirements

```json
{
  "name": "Human-readable name",
  "tag": "section",
  "class": "section-kebab-name",
  "settings": [...],
  "blocks": [...],
  "presets": [{ "name": "Section name" }]
}
```

- `"tag": "section"` — renders semantic `<section>` element
- `"class"` — CSS class for section-level targeting
- `presets` — required for section to appear in theme editor "Add section"

## Section Groups

Sections in `header-group` and `footer-group` appear on every page. Keep them lightweight.

## App Block Support

Add to every section's blocks array:

```json
{ "type": "@app" }
```

This is required for Shopify Theme Store approval.

## Performance Rules

- Never load a section's JS on pages where the section isn't present
- Use `loading="lazy"` for all images except hero (LCP)
- Avoid Liquid loops over large collections without `limit:`
- Use `paginate` for any collection iteration

## Naming Convention

- File: `kebab-case.liquid`
- Schema name: `"Title Case"`
- CSS class: `section-kebab-case`
- Section ID in JSON templates: `kebab-case`
