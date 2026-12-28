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

interface CollectionJsonProduct {
  id: number;
  title: string;
  handle: string;
  images?: Array<{ src: string }>;
  variants?: Array<{ id: number; available: boolean; price: string | number }>;
}

export function registerCartDrawer(AlpineInstance = window.Alpine) {
  AlpineInstance.data('cartDrawer', () => ({
    open: false,
    items: [] as CartItem[],
    upsells: [] as UpsellProduct[],
    itemCount: 0,
    totalPrice: 0,
    loading: false,
    error: '',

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
      this.error = '';
      document.body.style.overflow = 'hidden';
      this.$nextTick(() => {
        (this.$refs as Record<string, HTMLElement>).closeBtn?.focus();
      });
      this.loading = true;
      try {
        await this.refreshSection();
      } finally {
        this.loading = false;
      }
    },

    close(): void {
      this.open = false;
      document.body.style.overflow = '';
    },

    async fetchCart(): Promise<void> {
      try {
        const res = await fetch('/cart.json');
        if (!res.ok) return;
        const cart: Cart = await res.json();
        this.items = cart.items;
        this.itemCount = cart.item_count;
        this.totalPrice = cart.total_price;
        this.syncHeaderBubble(cart.item_count);
        window.__theme?.emit('cart:updated', cart);
      } catch {
        // Ignore transient network errors
      }
    },

    async loadUpsells(): Promise<void> {
      const container = document.querySelector<HTMLElement>('.cart-upsells');
      if (!container) {
        this.upsells = [];
        return;
      }
      const source = container.dataset.source || 'smart';
      const collectionHandle = container.dataset.collection || 'all';
      const limit = Math.max(1, Math.min(8, Number(container.dataset.limit || 4)));
      const showEmpty = container.dataset.showEmpty !== 'false';

      if (!this.items.length && !showEmpty) {
        this.upsells = [];
        return;
      }

      const inCartIds = new Set(this.items.map(i => i.product_id));
      const collected: UpsellProduct[] = [];
      const seenIds = new Set<number>();

      const pushCandidate = (prod: UpsellProduct) => {
        if (inCartIds.has(prod.id) || seenIds.has(prod.id)) return;
        if (!this.getAvailableVariantId(prod)) return;
        seenIds.add(prod.id);
        collected.push(prod);
      };

      if (this.items.length && source !== 'collection') {
        const intent = source === 'similar' ? 'related' : 'complementary';
        try {
          const productId = this.items[0].product_id;
          const res = await fetch(
            `/recommendations/products.json?product_id=${productId}&limit=${limit + 2}&intent=${intent}`
          );
          if (res.ok) {
            const data = (await res.json()) as { products?: UpsellProduct[] };
            (data.products || []).forEach(pushCandidate);
          }
        } catch {
          // Ignore and fall back to collection
        }
      }

      if (collected.length < limit) {
        try {
          const colRes = await fetch(
            `/collections/${encodeURIComponent(collectionHandle)}/products.json?limit=${limit + 6}`
          );
          if (colRes.ok) {
            const colData = (await colRes.json()) as { products?: CollectionJsonProduct[] };
            (colData.products || []).forEach(p => {
              const firstAvail = p.variants?.find(v => v.available) || p.variants?.[0];
              const priceCents = Math.round(parseFloat(String(firstAvail?.price || '0')) * 100);
              pushCandidate({
                id: p.id,
                title: p.title,
                url: `/products/${p.handle}`,
                featured_image: p.images?.[0]?.src || null,
                price: Number.isFinite(priceCents) ? priceCents : 0,
                variants: (p.variants || []).map(v => ({ id: v.id, available: v.available })),
              });
            });
          }
        } catch {
          // Ignore transient collection fallback errors
        }
      }

      this.upsells = collected.slice(0, limit);
    },

    getAvailableVariantId(prod: UpsellProduct): number | null {
      const variant = prod.variants?.find(v => v.available);
      return variant ? variant.id : null;
    },

    async reportCartError(res: Response, fallback: string): Promise<void> {
      const data = (await res.json().catch(() => ({}))) as {
        description?: string;
        message?: string;
      };
      const msg = data.description || data.message || fallback;
      this.error = msg;
      const toast = AlpineInstance.store('toast') as { show?: (m: string, v?: string) => void };
      toast?.show?.(msg, 'error');
    },

    async addUpsell(variantId: number | null): Promise<void> {
      if (!variantId) return;
      this.loading = true;
      this.error = '';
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
        } else {
          await this.reportCartError(res, 'Unable to add item to cart.');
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
          [
            'cart-drawer-count',
            'cart-drawer-shipping',
            'cart-drawer-items',
            'cart-drawer-footer',
          ].forEach(id => {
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
      this.error = '';
      try {
        const res = await fetch('/cart/change.json', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: key, quantity }),
        });
        if (!res.ok) {
          await this.reportCartError(res, 'Unable to update cart quantity.');
        }
        await this.refreshSection();
      } finally {
        this.loading = false;
      }
    },

    async saveForLater(key: string, handle: string, title: string): Promise<void> {
      const store = AlpineInstance.store('wishlist') as {
        add?: (h: string, t?: string) => boolean;
      };
      store?.add?.(handle, title);
      await this.updateQuantity(key, 0);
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
