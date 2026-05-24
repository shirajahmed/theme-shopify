# Accessibility Guide

## Standard: WCAG 2.1 AA

Shopify Theme Store requires WCAG 2.1 AA compliance. This is non-negotiable.

## Key Requirements

### Focus Management

- All interactive elements must be keyboard-focusable
- Focus order must be logical (matches visual order)
- Focus must be trapped inside modals/drawers when open (see `focus-trap.ts`)
- Focus must return to trigger element when modal/drawer closes
- Never use `outline: none` without a visible replacement

### Focus Styles

```css
/* In styles/base/accessibility.css */
:focus-visible {
  outline: 2px solid rgb(var(--color-accent));
  outline-offset: 3px;
}
```

Use `:focus-visible` (not `:focus`) to show focus ring only for keyboard users.

### Skip Links

- `<a href="#main-content">Skip to content</a>` is the first focusable element
- Visually hidden until focused (`.sr-only` + `.focus:not-sr-only`)
- Required by WCAG 2.4.1

### ARIA

- `aria-label` on all icon-only buttons
- `aria-expanded` on toggles (menus, accordions, dropdowns)
- `aria-controls` linking toggle to controlled element
- `aria-current="page"` on active navigation links
- `aria-live` regions for dynamic content (cart count, search results, form errors)
- `role="dialog"` + `aria-modal="true"` on modals/drawers
- `role="status"` for non-urgent announcements
- `role="alert"` for errors

### Images

- All `<img>` must have `alt` attribute
- Decorative images: `alt=""` (empty string, not missing)
- Product images: use product title as alt text
- Icons: `aria-hidden="true"` + `focusable="false"` on SVGs

### Color Contrast

- Normal text: minimum 4.5:1 contrast ratio
- Large text (18px+ or 14px+ bold): minimum 3:1
- UI components (buttons, inputs): minimum 3:1
- Test with: https://webaim.org/resources/contrastchecker/

### Forms

- Every input has an associated `<label>` (visible or `.sr-only`)
- Error messages are associated with inputs via `aria-describedby`
- Required fields marked with `aria-required="true"`
- Error state: `aria-invalid="true"` on invalid inputs

### Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  /* Disable all animations */
}
```

All animations must respect this preference. See `styles/tokens/motion.css`.

## Testing Checklist

- [ ] Tab through entire page — all interactive elements reachable
- [ ] Escape closes all modals/drawers
- [ ] Screen reader announces dynamic content changes
- [ ] Color contrast passes for all text
- [ ] No keyboard traps (except intentional modal traps)
- [ ] All images have appropriate alt text
- [ ] Forms are fully operable by keyboard
- [ ] Test with VoiceOver (macOS/iOS) and NVDA (Windows)
- [ ] Run axe DevTools browser extension
- [ ] Run `shopify theme check` — includes accessibility checks
