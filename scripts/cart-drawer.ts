interface CartItem {
  key: string;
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

function registerCartDrawer() {
  window.Alpine.data('cartDrawer', () => ({
    open: false,
    items: [] as CartItem[],
    itemCount: 0,
    totalPrice: 0,
    loading: false,

    async init() {
      window.addEventListener('cart-open', () => {
        void this.openDrawer();
      });
      await this.fetchCart();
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
    },

    syncHeaderBubble(count: number): void {
      const cartBtn = document.querySelector('.header__cart-btn');
      if (!cartBtn) return;
      let bubble = cartBtn.querySelector('.cart-count-bubble');
      if (count > 0) {
        if (!bubble) {
          bubble = document.createElement('span');
          bubble.className = 'cart-count-bubble';
          bubble.setAttribute('aria-hidden', 'true');
          cartBtn.appendChild(bubble);
        }
        bubble.textContent = String(count);
      } else if (bubble) {
        bubble.remove();
      }
    },

    async refreshSection(): Promise<void> {
      try {
        await this.fetchCart();
        const res = await fetch('/?sections=cart-drawer');
        const data = await res.json();
        if (data['cart-drawer']) {
          const doc = new DOMParser().parseFromString(data['cart-drawer'], 'text/html');
          const newItems = doc.getElementById('cart-drawer-items');
          const currentItems = document.getElementById('cart-drawer-items');
          if (newItems && currentItems) currentItems.innerHTML = newItems.innerHTML;

          const newFooter = doc.getElementById('cart-drawer-footer');
          const currentFooter = document.getElementById('cart-drawer-footer');
          if (newFooter && currentFooter) currentFooter.innerHTML = newFooter.innerHTML;
        }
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
