# Image Optimization Guide

## Shopify CDN Image Transformations

Always use Shopify's built-in image transformations. Never serve original images.

```liquid
{# Good #}
{{ image | image_url: width: 800 }}

{# Bad — serves original, potentially huge image #}
{{ image.src }}
```

## Responsive Images

Always use `srcset` + `sizes`:

```liquid
<img
  src="{{ image | image_url: width: 800 }}"
  srcset="
    {{ image | image_url: width: 400 }} 400w,
    {{ image | image_url: width: 800 }} 800w,
    {{ image | image_url: width: 1200 }} 1200w
  "
  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
  width="{{ image.width }}"
  height="{{ image.height }}"
  alt="{{ image.alt | escape }}"
  loading="lazy"
>
```

Use the `responsive-image` snippet — it handles all of this automatically.

## Width Guidelines by Context

| Context         | Widths to include           |
| --------------- | --------------------------- |
| Hero banner     | 750, 1100, 1500, 1780, 2000 |
| Product gallery | 600, 900, 1200              |
| Product card    | 360, 540, 720               |
| Collection card | 540, 720, 1080              |
| Thumbnail       | 80, 160                     |
| Logo            | 150, 300                    |

## LCP Image

The hero banner image is the LCP element. It must:

1. Use `loading="eager"` (not lazy)
2. Use `fetchpriority="high"`
3. Have a `<link rel="preload">` in `<head>` (via `content_for_header`)
4. Have explicit `width` and `height` attributes

## Aspect Ratios

Always set `aspect-ratio` on image containers to prevent CLS:

```css
.card__media {
  aspect-ratio: 1 / 1; /* Square product images */
}

.hero-banner {
  aspect-ratio: 16 / 9; /* Or use min-height */
}
```

## Format

Shopify CDN automatically serves WebP to supporting browsers. No action needed.
