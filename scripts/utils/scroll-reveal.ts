/**
 * scroll-reveal.ts — GPU-only IntersectionObserver reveal + grid stagger
 */

const REVEAL_SELECTOR = [
  '[data-animate]',
  '.section-header',
  '.grid-products > .card',
  '.featured-collections .card',
  '.multicolumn__card',
  '.testimonial',
  '.trust-badge',
  '.image-with-text__media',
  '.image-with-text__content',
  '.shop-the-look__media',
  '.shop-the-look__sidebar',
  '.before-after__viewport',
  '.guided-quiz__card',
  '.custom-blocks__layout > *',
  '.faq__item',
  '.footer__block',
].join(', ');

export function initScrollReveal(root: ParentNode = document): void {
  if (document.documentElement.dataset.animations === 'false') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;

  const targets = Array.from(root.querySelectorAll<HTMLElement>(REVEAL_SELECTOR)).filter(
    el => !el.classList.contains('is-revealed')
  );

  if (!targets.length) return;

  const viewportH = window.innerHeight || 800;
  const pending: HTMLElement[] = [];

  targets.forEach((el, idx) => {
    el.classList.add('reveal-on-scroll');
    el.style.setProperty('--stagger-index', String(idx % 4));

    const rect = el.getBoundingClientRect();
    if (rect.top < viewportH * 0.96) {
      requestAnimationFrame(() => el.classList.add('is-revealed'));
    } else {
      pending.push(el);
    }
  });

  if (!pending.length) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
  );

  pending.forEach(el => observer.observe(el));
}
