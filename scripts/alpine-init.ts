import Alpine from 'alpinejs';
import focus from '@alpinejs/focus';

Alpine.plugin(focus);

// Make Alpine available globally for feature bundles before DOMContentLoaded
(window as Window & { Alpine: typeof Alpine }).Alpine = Alpine;

// Start Alpine after all deferred feature modules have registered their components
document.addEventListener('DOMContentLoaded', () => {
  Alpine.start();
});
