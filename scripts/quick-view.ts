function registerQuickView() {
  window.Alpine.data('quickView', () => ({
    open: false,
    loading: false,
    html: '',
    triggerEl: null as HTMLElement | null,
    cleanup: null as (() => void) | null,

    async openQuickView(productUrl: string, trigger: HTMLElement): Promise<void> {
      this.triggerEl = trigger;
      this.loading = true;
      this.open = true;
      document.body.style.overflow = 'hidden';

      try {
        const res = await fetch(productUrl);
        const pageHtml = await res.text();
        const doc = new DOMParser().parseFromString(pageHtml, 'text/html');
        const productGrid = doc.querySelector('.product__grid');
        this.html = productGrid ? productGrid.outerHTML : '';

        this.$nextTick(() => {
          const portal = document.getElementById('quick-view-modal');
          if (portal) {
            this.cleanup = window.__theme.initFocusTrap(portal);
            this.bindQuickViewForm(portal);
          }
          window.dispatchEvent(new CustomEvent('quick-view-opened'));
        });
      } finally {
        this.loading = false;
      }
    },

    bindQuickViewForm(portal: HTMLElement): void {
      const form = portal.querySelector<HTMLFormElement>('form[action*="/cart/add"]');
      if (!form) return;

      const atcBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
      form.addEventListener('submit', async e => {
        e.preventDefault();
        if (!atcBtn) return;
        atcBtn.disabled = true;
        const originalText = atcBtn.textContent;
        atcBtn.textContent = 'Adding...';

        const variantInput = form.querySelector<HTMLInputElement>('input[name="id"]');
        const qtyInput = portal.querySelector<HTMLInputElement>('input[name="quantity"]');

        try {
          const res = await fetch('/cart/add.json', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              id: variantInput?.value,
              quantity: parseInt(qtyInput?.value || '1', 10),
            }),
          });
          if (!res.ok) throw new Error('Add to cart failed');
          this.closeQuickView();
          window.dispatchEvent(new CustomEvent('cart-open'));
        } catch {
          atcBtn.textContent = 'Error — try again';
          setTimeout(() => {
            atcBtn.textContent = originalText;
            atcBtn.disabled = false;
          }, 2000);
        }
      });
    },

    closeQuickView(): void {
      this.open = false;
      this.html = '';
      document.body.style.overflow = '';
      if (this.cleanup) {
        this.cleanup();
        this.cleanup = null;
      }
      this.triggerEl?.focus();
    },
  }));
}

if (window.Alpine) {
  registerQuickView();
} else {
  document.addEventListener('alpine:init', registerQuickView);
}
