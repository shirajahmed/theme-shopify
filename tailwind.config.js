// tailwind.config.js
// Why Tailwind: utility-first approach eliminates unused CSS via purging.
// content paths ensure only classes used in Liquid/JS are included in build.
// Design tokens defined here become the single source of truth for the theme.

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './layout/**/*.liquid',
    './sections/**/*.liquid',
    './snippets/**/*.liquid',
    './templates/**/*.liquid',
    './blocks/**/*.liquid',
    './scripts/**/*.{js,ts}',
  ],
  theme: {
    extend: {
      // --- Color Tokens ---
      // Merchants override these via CSS custom properties in settings_schema.json
      colors: {
        primary: 'rgb(var(--color-primary) / <alpha-value>)',
        secondary: 'rgb(var(--color-secondary) / <alpha-value>)',
        accent: 'rgb(var(--color-accent) / <alpha-value>)',
        background: 'rgb(var(--color-background) / <alpha-value>)',
        foreground: 'rgb(var(--color-foreground) / <alpha-value>)',
        muted: 'rgb(var(--color-muted) / <alpha-value>)',
        border: 'rgb(var(--color-border) / <alpha-value>)',
        error: 'rgb(var(--color-error) / <alpha-value>)',
        success: 'rgb(var(--color-success) / <alpha-value>)',
      },
      // --- Typography Scale ---
      fontFamily: {
        heading: 'var(--font-heading-family)',
        body: 'var(--font-body-family)',
      },
      fontSize: {
        'display-xl': ['clamp(2.5rem, 5vw, 4rem)', { lineHeight: '1.1' }],
        'display-lg': ['clamp(2rem, 4vw, 3rem)', { lineHeight: '1.15' }],
        'display-md': ['clamp(1.5rem, 3vw, 2.25rem)', { lineHeight: '1.2' }],
      },
      // --- Spacing Scale ---
      spacing: {
        section: 'var(--section-spacing)',
        'section-sm': 'var(--section-spacing-sm)',
      },
      // --- Container ---
      maxWidth: {
        page: 'var(--page-width)',
        narrow: 'var(--narrow-width)',
      },
      // --- Animation ---
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
};
