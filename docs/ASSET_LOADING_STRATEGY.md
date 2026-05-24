# Asset Loading Strategy

## Load Order (layout/theme.liquid)

```
1. <meta charset> and <meta viewport>          — Parser directives
2. <link rel="preconnect">                     — Early connection hints
3. Critical CSS (inlined <style>)              — Eliminates render-blocking CSS
4. css-variables snippet                       — Design tokens (inlined)
5. Font preloads                               — Prevents FOUT on heading font
6. content_for_header                          — Shopify analytics, app scripts
7. Full stylesheet (async)                     — Non-blocking
8. Alpine.js (defer + module)                  — After HTML parsed
9. theme.js (defer + module)                   — After HTML parsed
```

## Why `type="module"` + `defer`

Module scripts are deferred by default. Adding both ensures:

- Script doesn't block HTML parsing
- Script executes after DOM is ready
- Modules are only executed once (no duplicate execution)
- Native ES module tree-shaking in supporting browsers

## Section-Specific Scripts

Each interactive section loads its own script:

```liquid
{# In cart-drawer.liquid #}
<script src="{{ 'cart-drawer.js' | asset_url }}" defer type="module"></script>
```

This means:

- Product pages don't load `collection-filters.js`
- Collection pages don't load `product-gallery.js`
- Reduces total JS parsed per page

## CSS Loading

```liquid
{# Async CSS loading — doesn't block rendering #}
<link rel="preload" href="{{ 'theme.css' | asset_url }}" as="style" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link rel="stylesheet" href="{{ 'theme.css' | asset_url }}"></noscript>
```

TODO: Implement this pattern. Currently using synchronous stylesheet_tag for simplicity.

## Third-Party Scripts

- Never load third-party scripts synchronously
- Always use `defer` or `async`
- Prefer loading after user interaction (e.g., chat widgets)
- Document all third-party scripts in theme settings for merchant awareness
