/**
 * alpine-init.ts — Alpine.js initialization
 *
 * Why Alpine: ~15kb, declarative, no virtual DOM, works with Liquid templates.
 * Components registered here are available globally across all sections.
 * Section-specific Alpine data is defined inline in Liquid for co-location.
 */

import Alpine from 'alpinejs';
import focus from '@alpinejs/focus'; // Focus trap plugin for modals/drawers

// Register plugins
Alpine.plugin(focus);

// TODO: Register global Alpine stores
// Alpine.store('cart', cartStore);
// Alpine.store('wishlist', wishlistStore);

// TODO: Register global Alpine components
// Alpine.data('cartDrawer', cartDrawerComponent);
// Alpine.data('megaMenu', megaMenuComponent);
// Alpine.data('mobileMenu', mobileMenuComponent);

// Start Alpine after all components are registered
Alpine.start();

// Make Alpine available for debugging in development
if (process.env.NODE_ENV !== 'production') {
  (window as Window & { Alpine: typeof Alpine }).Alpine = Alpine;
}
