import Alpine from 'alpinejs';
import focus from '@alpinejs/focus';

Alpine.plugin(focus);

// Make Alpine available globally for feature bundles
(window as Window & { Alpine: typeof Alpine }).Alpine = Alpine;

Alpine.start();
