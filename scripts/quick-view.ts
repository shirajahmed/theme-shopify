interface QuickViewVariant {
  id: number;
  title: string;
  options: string[];
  available: boolean;
  price: number;
  compare_at_price: number | null;
  featured_image?: { src?: string } | null;
}

interface QuickViewOption {
  name: string;
  position: number;
  values: string[];
}

interface QuickViewProduct {
  id: number;
  title: string;
  handle: string;
  vendor: string;
  url: string;
  available: boolean;
  price: number;
  compare_at_price: number | null;
  images: string[];
  featured_image: string | null;
  options: QuickViewOption[];
  variants: QuickViewVariant[];
}

function parseSwatchMap(raw: string): Record<string, string> {
  const map: Record<string, string> = {};
  if (!raw) return map;
  raw.split(',').forEach(entry => {
    const idx = entry.indexOf(':');
    if (idx === -1) return;
    const key = entry.slice(0, idx).trim().toLowerCase();
    const val = entry.slice(idx + 1).trim();
    if (key && val) map[key] = val;
  });
  return map;
}

export function registerQuickView(AlpineInstance = window.Alpine) {
  AlpineInstance.data('quickView', () => ({
    open: false,
    loading: false,
    adding: false,
    error: '',
    product: null as QuickViewProduct | null,
    selectedOptions: {} as Record<number, string>,
    activeVariant: null as QuickViewVariant | null,
    activeImageIndex: 0,
    quantity: 1,
    swatchMap: {} as Record<string, string>,
    triggerEl: null as HTMLElement | null,
    cleanup: null as (() => void) | null,

    init() {
      const root = (this as unknown as { $el?: HTMLElement }).$el;
      if (root?.dataset?.swatchMap) {
        this.swatchMap = parseSwatchMap(root.dataset.swatchMap);
      }
    },

    async openQuickView(productUrl: string, trigger: HTMLElement): Promise<void> {
      this.triggerEl = trigger;
      this.loading = true;
      this.error = '';
      this.product = null;
      this.activeVariant = null;
      this.selectedOptions = {};
      this.activeImageIndex = 0;
      this.quantity = 1;
      this.open = true;
      document.body.style.overflow = 'hidden';

      const cleanPath = (productUrl || '').split('?')[0].replace(/\/$/, '');
      const jsonUrl = `${cleanPath}.js`;

      try {
        const res = await fetch(jsonUrl);
        if (!res.ok) throw new Error('Failed to load product');
        const data = (await res.json()) as QuickViewProduct;
        this.product = data;

        const initial = data.variants?.find(v => v.available) || data.variants?.[0] || null;
        if (initial) {
          this.activeVariant = initial;
          (initial.options || []).forEach((val, i) => {
            this.selectedOptions[i + 1] = val;
          });
          this.syncImageToVariant(initial);
        }

        this.$nextTick(() => {
          const portal = document.getElementById('quick-view-modal');
          if (portal) {
            this.cleanup = window.__theme?.initFocusTrap?.(portal) ?? null;
          }
          window.dispatchEvent(new CustomEvent('quick-view-opened'));
        });
      } catch {
        this.error = 'Unable to load product preview. Please try again.';
      } finally {
        this.loading = false;
      }
    },

    get images(): string[] {
      const list = this.product?.images || [];
      if (list.length) return list;
      return this.product?.featured_image ? [this.product.featured_image] : [];
    },

    get activeImage(): string {
      return this.images[this.activeImageIndex] || this.images[0] || '';
    },

    get hasMultipleImages(): boolean {
      return this.images.length > 1;
    },

    get hasRealOptions(): boolean {
      if (!this.product?.options?.length) return false;
      if (
        this.product.options.length === 1 &&
        this.product.options[0].values.length === 1 &&
        this.product.options[0].values[0] === 'Default Title'
      ) {
        return false;
      }
      return true;
    },

    get displayPrice(): number {
      return this.activeVariant ? this.activeVariant.price : this.product?.price || 0;
    },

    get displayCompareAt(): number {
      const cmp = this.activeVariant
        ? this.activeVariant.compare_at_price
        : this.product?.compare_at_price;
      return cmp && cmp > this.displayPrice ? cmp : 0;
    },

    get hasSale(): boolean {
      return Boolean(this.displayCompareAt && this.displayCompareAt > this.displayPrice);
    },

    get savePercent(): number {
      if (!this.hasSale || !this.displayCompareAt) return 0;
      return Math.round(
        ((this.displayCompareAt - this.displayPrice) / this.displayCompareAt) * 100
      );
    },

    get isAvailable(): boolean {
      return Boolean(this.activeVariant ? this.activeVariant.available : this.product?.available);
    },

    get wishlisted(): boolean {
      if (!this.product) return false;
      const store = AlpineInstance.store('wishlist') as { has?: (h: string) => boolean };
      return Boolean(store?.has?.(this.product.handle));
    },

    isColorOption(name: string): boolean {
      const lower = (name || '').toLowerCase();
      return lower === 'color' || lower === 'colour';
    },

    swatchStyle(value: string): string {
      const key = (value || '').trim().toLowerCase();
      const color = this.swatchMap[key] || key.replace(/[^a-z0-9#]/g, '');
      return `background-color: ${color};`;
    },

    selectOption(position: number, value: string): void {
      this.selectedOptions[position] = value;
      this.error = '';
      if (!this.product?.variants?.length) return;
      const match = this.product.variants.find(v =>
        v.options.every(
          (opt, i) => !this.selectedOptions[i + 1] || this.selectedOptions[i + 1] === opt
        )
      );
      if (match) {
        this.activeVariant = match;
        this.syncImageToVariant(match);
      }
    },

    isOptionAvailable(position: number, value: string): boolean {
      if (!this.product?.variants?.length) return true;
      return this.product.variants.some(
        v =>
          v.available &&
          v.options[position - 1] === value &&
          v.options.every(
            (opt, i) =>
              i + 1 === position ||
              !this.selectedOptions[i + 1] ||
              this.selectedOptions[i + 1] === opt
          )
      );
    },

    syncImageToVariant(variant: QuickViewVariant): void {
      const src = variant.featured_image?.src;
      if (!src || !this.images.length) return;
      const normalize = (u: string) => u.replace(/^https?:/, '').split('?')[0];
      const target = normalize(src);
      const idx = this.images.findIndex(img => normalize(img) === target);
      if (idx >= 0) this.activeImageIndex = idx;
    },

    prevImage(): void {
      if (this.images.length <= 1) return;
      this.activeImageIndex =
        this.activeImageIndex - 1 >= 0 ? this.activeImageIndex - 1 : this.images.length - 1;
    },

    nextImage(): void {
      if (this.images.length <= 1) return;
      this.activeImageIndex =
        this.activeImageIndex + 1 < this.images.length ? this.activeImageIndex + 1 : 0;
    },

    stepQty(delta: number): void {
      this.quantity = Math.max(1, Number(this.quantity || 1) + delta);
    },

    toggleWishlist(): void {
      if (!this.product) return;
      const store = AlpineInstance.store('wishlist') as {
        toggle?: (h: string, t?: string) => boolean;
      };
      store?.toggle?.(this.product.handle, this.product.title);
    },

    async addToCart(): Promise<void> {
      if (!this.activeVariant || !this.isAvailable || this.adding) return;
      this.adding = true;
      this.error = '';
      try {
        const res = await fetch('/cart/add.json', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: this.activeVariant.id,
            quantity: Math.max(1, Number(this.quantity || 1)),
          }),
        });
        if (!res.ok) {
          const data = (await res.json().catch(() => ({}))) as {
            description?: string;
            message?: string;
          };
          this.error = data.description || data.message || 'Unable to add item to cart.';
          return;
        }
        const added = await res.json();
        window.__theme?.emit('cart:added', added);
        this.closeQuickView();
        window.dispatchEvent(new CustomEvent('cart-open'));
      } catch {
        this.error = 'Unable to add item to cart. Please try again.';
      } finally {
        this.adding = false;
      }
    },

    formatMoney(cents: number): string {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: window.Shopify?.currency?.active || 'USD',
      }).format(cents / 100);
    },

    closeQuickView(): void {
      this.open = false;
      this.error = '';
      this.product = null;
      this.activeVariant = null;
      document.body.style.overflow = '';
      if (this.cleanup) {
        this.cleanup();
        this.cleanup = null;
      }
      this.triggerEl?.focus();
    },
  }));
}
