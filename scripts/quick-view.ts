document.addEventListener('alpine:init', () => {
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
      try {
        const res = await fetch(`${productUrl}?sections=main-product`);
        const data = await res.json();
        this.html = data['main-product'] ?? '';
        this.$nextTick(() => {
          const portal = document.getElementById('quick-view-modal');
          if (portal) this.cleanup = window.__theme.initFocusTrap(portal);
          window.dispatchEvent(new CustomEvent('quick-view-opened'));
        });
      } finally {
        this.loading = false;
      }
    },

    closeQuickView(): void {
      this.open = false;
      this.html = '';
      if (this.cleanup) {
        this.cleanup();
        this.cleanup = null;
      }
      this.triggerEl?.focus();
    },
  }));
});
