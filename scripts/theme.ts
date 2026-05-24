/**
 * theme.ts — Global theme entry point
 *
 * Philosophy: minimal JS. Only load what's needed globally.
 * Section-specific JS is split into separate bundles (see esbuild.config.js).
 * Why: reduces main thread work, improves INP and TTI.
 */

import { initLazyImages } from './utils/lazy-images';
import { initFocusTrap } from './utils/focus-trap';
import { announceToScreenReader } from './utils/accessibility';

// Replace no-js class — enables CSS that requires JS
document.documentElement.classList.replace('no-js', 'js');

// Lazy load images not in initial viewport
initLazyImages();

// Expose utilities globally for Liquid-rendered Alpine components
window.__theme = {
  announceToScreenReader,
  initFocusTrap,
};

// TODO: Add global event bus for cross-component communication
// TODO: Add cart state management
// TODO: Add customer account state
