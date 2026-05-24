# Responsive Design Guide

## Breakpoints

Defined in `tailwind.config.js` and `theme.config.js`:

| Name  | Value  | Use case      |
| ----- | ------ | ------------- |
| `sm`  | 640px  | Large phones  |
| `md`  | 768px  | Tablets       |
| `lg`  | 1024px | Small laptops |
| `xl`  | 1280px | Desktops      |
| `2xl` | 1536px | Large screens |

## Mobile-First Approach

Write base styles for mobile, then override for larger screens:

```css
/* Mobile first */
.grid-products {
  grid-template-columns: repeat(2, 1fr); /* 2 columns on mobile */
}

@media (min-width: 768px) {
  .grid-products {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (min-width: 1024px) {
  .grid-products {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

## Typography: Fluid Scaling

Use `clamp()` for fluid type that scales between breakpoints without media queries:

```css
h1 {
  font-size: clamp(2rem, 4vw, 3.5rem);
}
```

This eliminates layout shifts from font size jumps at breakpoints.

## Touch Targets

- Minimum touch target size: 44×44px (WCAG 2.5.5)
- Buttons and links must meet this minimum
- Use padding to increase target size without changing visual size

## Navigation

- Desktop: mega menu (horizontal)
- Mobile: drawer menu (full-screen overlay)
- Breakpoint switch: `md` (768px)
- Never show both simultaneously

## Images

- Always use `sizes` attribute matching actual CSS layout
- Test images at all breakpoints to ensure correct resolution is served
