/**
 * scroll-reveal.ts — Lightweight GPU-only IntersectionObserver reveal + grid stagger
 */

export function initScrollReveal(root: ParentNode = document): void {
  if (document.documentElement.dataset.animations === 'false') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;

  const targets = Array.from(
    root.querySelectorAll<HTMLElement>(
      '[data-animate], .section-header, .grid-products > .card, .multicolumn__card, .testimonial'
    )
  ).filter(el => !el.classList.contains('is-revealed'));

  if (!targets.length) return;

  targets.forEach((el, idx) => {
    el.classList.add('reveal-on-scroll');
    if (
      el.classList.contains('card') ||
      el.classList.contains('multicolumn__card') ||
      el.classList.contains('testimonial')
    ) {
      el.style.setProperty('--stagger-index', String(idx % 4));
    }
  });

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );

  targets.forEach(el => observer.observe(el));
}
