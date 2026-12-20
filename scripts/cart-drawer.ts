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

document.addEventListener('alpine:init', () => {
  window.Alpine.data('cartDrawer', () => ({
    open: false,
    items: [] as CartItem[],
    itemCount: 0,
    totalPrice: 0,
    loading: false,

    async init() {
      await this.fetchCart();
      window.addEventListener('cart-open', () => {
        this.open = true;
      });
    },

    async fetchCart(): Promise<void> {
      const res = await fetch('/cart.json');
      const cart: Cart = await res.json();
      this.items = cart.items;
      this.itemCount = cart.item_count;
      this.totalPrice = cart.total_price;
    },

    async updateQuantity(key: string, quantity: number): Promise<void> {
      this.loading = true;
      try {
        await fetch('/cart/change.json', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: key, quantity }),
        });
        await this.fetchCart();
        // Re-render drawer body via Section Rendering API
        const res = await fetch('/?sections=cart-drawer');
        const data = await res.json();
        if (data['cart-drawer']) {
          const doc = new DOMParser().parseFromString(data['cart-drawer'], 'text/html');
          const newItems = doc.getElementById('cart-drawer-items');
          const current = document.getElementById('cart-drawer-items');
          if (newItems && current) current.innerHTML = newItems.innerHTML;
        }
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
});
