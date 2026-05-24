/**
 * lazy-images.ts — Native lazy loading + IntersectionObserver fallback
 * Why: improves LCP by not loading off-screen images on initial paint.
 */

export function initLazyImages(): void {
  // Modern browsers support loading="lazy" natively — no JS needed.
  // This handles the data-src pattern for background images and edge cases.
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        const src = el.dataset.bgSrc;
        if (src) {
          el.style.backgroundImage = `url(${src})`;
          delete el.dataset.bgSrc;
        }
        observer.unobserve(el);
      });
    },
    { rootMargin: '200px' } // Start loading 200px before entering viewport
  );

  document.querySelectorAll('[data-bg-src]').forEach(el => observer.observe(el));
}
