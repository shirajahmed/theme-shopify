interface CartItem {
  key: string;
  product_id: number;
  title: string;
  variant_title: string | null;
  price: number;
  quantity: number;
  final_line_price: number;
  url: string;
  image: string | null;
  product: { title: string; has_only_default_variant: boolean };
  variant: { title: string };
}

interface Cart {
  items: CartItem[];
  item_count: number;
  total_price: number;
}

interface UpsellProduct {
  id: number;
  title: string;
  url: string;
  featured_image: string | null;
  price: number;
  variants: Array<{ id: number; available: boolean }>;
}

function registerCartDrawer() {
  window.Alpine.data('cartDrawer', () => ({
    open: false,
    items: [] as CartItem[],
    upsells: [] as UpsellProduct[],
    itemCount: 0,
    totalPrice: 0,
    loading: false,

    async init() {
      window.addEventListener('cart-open', () => {
        void this.openDrawer();
      });
      window.addEventListener('cart-refresh', () => {
        void this.refreshSection();
      });
      await this.fetchCart();
      await this.loadUpsells();
    },

    async openDrawer(): Promise<void> {
      this.open = true;
      document.body.style.overflow = 'hidden';
      this.$nextTick(() => {
        (this.$refs as Record<string, HTMLElement>).closeBtn?.focus();
      });
      await this.refreshSection();
    },

    close(): void {
      this.open = false;
      document.body.style.overflow = '';
    },

    async fetchCart(): Promise<void> {
      const res = await fetch('/cart.json');
      const cart: Cart = await res.json();
      this.items = cart.items;
      this.itemCount = cart.item_count;
      this.totalPrice = cart.total_price;
      this.syncHeaderBubble(cart.item_count);
      window.__theme?.emit('cart:updated', cart);
    },

    async loadUpsells(): Promise<void> {
      if (!this.items.length) {
        this.upsells = [];
        return;
      }
      try {
        const productId = this.items[0].product_id;
        const res = await fetch(
          `/recommendations/products.json?product_id=${productId}&limit=4&intent=complementary`
        );
        if (!res.ok) return;
        const data = (await res.json()) as { products?: UpsellProduct[] };
        const inCartIds = new Set(this.items.map(i => i.product_id));
        this.upsells = (data.products || []).filter(p => !inCartIds.has(p.id)).slice(0, 3);
      } catch {
        this.upsells = [];
      }
    },

    async addUpsell(variantId: number): Promise<void> {
      this.loading = true;
      try {
        const res = await fetch('/cart/add.json', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: variantId, quantity: 1 }),
        });
        if (res.ok) {
          const added = await res.json();
          window.__theme?.emit('cart:added', added);
          await this.refreshSection();
        }
      } finally {
        this.loading = false;
      }
    },

    syncHeaderBubble(count: number): void {
      document.querySelectorAll('.header__cart-btn, .mobile-bottom-nav__cart').forEach(btn => {
        let bubble = btn.querySelector('.cart-count-bubble');
        if (count > 0) {
          if (!bubble) {
            bubble = document.createElement('span');
            bubble.className = 'cart-count-bubble';
            bubble.setAttribute('aria-hidden', 'true');
            btn.appendChild(bubble);
          }
          bubble.textContent = String(count);
        } else if (bubble) {
          bubble.remove();
        }
      });
    },

    async refreshSection(): Promise<void> {
      try {
        await this.fetchCart();
        const res = await fetch('/?sections=cart-drawer');
        const data = await res.json();
        if (data['cart-drawer']) {
          const doc = new DOMParser().parseFromString(data['cart-drawer'], 'text/html');
          ['cart-drawer-shipping', 'cart-drawer-items', 'cart-drawer-footer'].forEach(id => {
            const nextEl = doc.getElementById(id);
            const curEl = document.getElementById(id);
            if (nextEl && curEl) curEl.innerHTML = nextEl.innerHTML;
          });
        }
        await this.loadUpsells();
      } catch {
        // Ignore transient network errors
      }
    },

    async updateQuantity(key: string, quantity: number): Promise<void> {
      this.loading = true;
      try {
        await fetch('/cart/change.json', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: key, quantity }),
        });
        await this.refreshSection();
      } finally {
        this.loading = false;
      }
    },

    async removeItem(key: string): Promise<void> {
      await this.updateQuantity(key, 0);
    },

    formatMoney(cents: number): string {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: window.Shopify?.currency?.active || 'USD',
      }).format(cents / 100);
    },
  }));
}

if (window.Alpine) {
  registerCartDrawer();
} else {
  document.addEventListener('alpine:init', registerCartDrawer);
}
