import Alpine from 'alpinejs';

interface SimpleProduct {
  id: number;
  title: string;
  handle: string;
  url: string;
  price: number;
  compare_at_price?: number | null;
  available: boolean;
  featured_image: string;
  variants?: Array<{ id: number; title?: string; available: boolean; price?: number }>;
}

interface QuickOrderRow {
  id: number;
  product: string;
  variant: string;
  sku: string;
  price: number;
  available: boolean;
  url: string;
  min?: number;
  max?: number | null;
  step?: number;
  qty: number;
}

interface TransferItem {
  id: number;
  title: string;
  price: number;
  image: string;
}

interface CardVariant {
  id: number;
  options: string[];
  available: boolean;
  price: number;
  compare_at_price: number | null;
  image: string | null;
}

function formatMoney(cents: number, fallbackCurrency = 'USD'): string {
  const currency =
    (window as unknown as { Shopify?: { currency?: { active?: string } } }).Shopify?.currency
      ?.active || fallbackCurrency;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(cents / 100);
}

export function registerAlpineComponents(): void {
  Alpine.data('siteHeader', (stickyMode = 'always') => ({
    hidden: false,
    scrolled: false,
    lastY: 0,
    init() {
      this.scrolled = window.scrollY > 40;
      window.addEventListener(
        'scroll',
        () => {
          const y = window.scrollY;
          this.scrolled = y > 40;
          if (stickyMode === 'scroll-up') {
            this.hidden = y > 120 && y > this.lastY;
          }
          this.lastY = y;
        },
        { passive: true }
      );
    },
  }));

  Alpine.data('mobileMenu', () => ({
    open: false,
    openMenu() {
      this.open = true;
      document.body.style.overflow = 'hidden';
      this.$nextTick(() => {
        (this.$refs as Record<string, HTMLElement>).closeBtn?.focus();
      });
    },
    closeMenu() {
      this.open = false;
      document.body.style.overflow = '';
    },
  }));

  Alpine.data('announcementBar', (total = 1, autoRotate = true) => ({
    visible: true,
    active: 0,
    total,
    init() {
      if (this.total > 1 && autoRotate) {
        window.setInterval(() => {
          this.active = (this.active + 1) % this.total;
        }, 4500);
      }
    },
    prev() {
      this.active = (this.active - 1 + this.total) % this.total;
    },
    next() {
      this.active = (this.active + 1) % this.total;
    },
  }));

  Alpine.data('slideshow', (total = 1, autoplay = true, intervalSec = 5) => ({
    active: 0,
    total,
    timer: null as number | null,
    init() {
      if (autoplay && this.total > 1) {
        this.timer = window.setInterval(() => this.next(), Math.max(2, intervalSec) * 1000);
      }
    },
    prev() {
      this.active = (this.active - 1 + this.total) % this.total;
    },
    next() {
      this.active = (this.active + 1) % this.total;
    },
  }));

  Alpine.data(
    'recentlyViewed',
    (currentHandle: string | null, limit = 4, fallbackCurrency = 'USD') => ({
      items: [] as SimpleProduct[],
      loading: false,
      async init() {
        const KEY = 'apex_recently_viewed';
        let handles: string[] = [];
        try {
          handles = JSON.parse(localStorage.getItem(KEY) || '[]') as string[];
        } catch {
          handles = [];
        }
        if (currentHandle) {
          handles = [currentHandle, ...handles.filter(h => h !== currentHandle)].slice(0, 8);
          try {
            localStorage.setItem(KEY, JSON.stringify(handles));
          } catch {
            // Ignore storage errors
          }
          handles = handles.filter(h => h !== currentHandle);
        }
        const target = handles.slice(0, limit);
        if (!target.length) return;
        this.loading = true;
        try {
          const results = await Promise.all(
            target.map(h =>
              fetch(`/products/${h}.js`)
                .then(r => (r.ok ? r.json() : null))
                .catch(() => null)
            )
          );
          this.items = results.filter(Boolean) as SimpleProduct[];
        } finally {
          this.loading = false;
        }
      },
      formatMoney(cents: number): string {
        return formatMoney(cents, fallbackCurrency);
      },
    })
  );

  Alpine.data(
    'stickyAtc',
    (
      variantTitle: string,
      variantPrice: number,
      available: boolean,
      hasVariants: boolean,
      fallbackCurrency = 'USD'
    ) => ({
      visible: false,
      variantTitle,
      variantPrice,
      available,
      hasVariants,
      init() {
        const target = document.getElementById('product-atc-btn');
        if (target && 'IntersectionObserver' in window) {
          const obs = new IntersectionObserver(
            entries => {
              const entry = entries[0];
              this.visible = !entry.isIntersecting && entry.boundingClientRect.top < 0;
            },
            { threshold: 0 }
          );
          obs.observe(target);
        }
        window.addEventListener('variant-changed', (e: Event) => {
          const v = (
            e as CustomEvent<{
              variant?: { title: string; price: number; available: boolean };
            }>
          ).detail?.variant;
          if (!v) return;
          this.variantTitle = v.title;
          this.variantPrice = v.price;
          this.available = Boolean(v.available);
        });
      },
      formatMoney(cents: number): string {
        return formatMoney(cents, fallbackCurrency);
      },
      triggerAtc() {
        const btn = document.getElementById('product-atc-btn') as HTMLButtonElement | null;
        if (btn && !btn.disabled) btn.click();
      },
    })
  );

  interface WishlistStoreApi {
    handles: string[];
    remove?: (h: string) => void;
    clear?: () => void;
    prune?: (dead: string[]) => void;
    addMany?: (incoming: string[]) => void;
  }

  function createWishlistController(
    fallbackCurrency: string,
    options: { closeOnMove: boolean; initialLoading: boolean }
  ) {
    return {
      open: false,
      items: [] as SimpleProduct[],
      selectedVariants: {} as Record<number, number>,
      loading: options.initialLoading,
      movingId: null as number | null,
      movingAll: false,
      async openDrawer() {
        this.open = true;
        document.body.style.overflow = 'hidden';
        const self = this as unknown as {
          $nextTick: (cb: () => void) => void;
          $refs: Record<string, HTMLElement>;
        };
        self.$nextTick(() => {
          self.$refs.closeBtn?.focus();
        });
        await this.loadProducts();
      },
      close() {
        this.open = false;
        document.body.style.overflow = '';
      },
      async loadProducts() {
        const store = Alpine.store('wishlist') as WishlistStoreApi;
        const handles = store?.handles || [];
        if (!handles.length) {
          this.items = [];
          this.loading = false;
          return;
        }
        this.loading = true;
        const deadHandles: string[] = [];
        try {
          const res = await Promise.all(
            handles.map(async h => {
              try {
                const r = await fetch(`/products/${h}.js`);
                if (r.status === 404) {
                  deadHandles.push(h);
                  return null;
                }
                return r.ok ? ((await r.json()) as SimpleProduct) : null;
              } catch {
                return null;
              }
            })
          );
          if (deadHandles.length) {
            store?.prune?.(deadHandles);
          }
          const loaded = res.filter(Boolean) as SimpleProduct[];
          loaded.forEach(item => {
            if (!this.selectedVariants[item.id]) {
              const firstAvail = item.variants?.find(v => v.available) || item.variants?.[0];
              if (firstAvail) this.selectedVariants[item.id] = firstAvail.id;
            }
          });
          this.items = loaded;
        } finally {
          this.loading = false;
        }
      },
      hasDiscount(item: SimpleProduct): boolean {
        return Boolean(item.compare_at_price && item.compare_at_price > item.price);
      },
      hasMultipleVariants(item: SimpleProduct): boolean {
        return Boolean(item.variants && item.variants.length > 1);
      },
      getSelectedVariantId(item: SimpleProduct): number | null {
        const chosenId = Number(this.selectedVariants[item.id] || 0);
        if (chosenId) return chosenId;
        const fallback = item.variants?.find(v => v.available) || item.variants?.[0];
        return fallback ? fallback.id : null;
      },
      removeItem(handle: string) {
        const store = Alpine.store('wishlist') as WishlistStoreApi;
        store?.remove?.(handle);
        this.items = this.items.filter(i => i.handle !== handle);
      },
      clearAll() {
        const store = Alpine.store('wishlist') as WishlistStoreApi;
        store?.clear?.();
        this.items = [];
      },
      async moveToCart(item: SimpleProduct) {
        const variantId = this.getSelectedVariantId(item);
        if (!variantId || this.movingId) return;
        this.movingId = item.id;
        try {
          const res = await fetch('/cart/add.json', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: variantId, quantity: 1 }),
          });
          if (res.ok) {
            const added = await res.json();
            window.__theme?.emit('cart:added', added);
            if (options.closeOnMove) this.close();
            window.dispatchEvent(new CustomEvent('cart-open'));
          } else {
            const err = (await res.json().catch(() => ({}))) as { description?: string };
            const toast = Alpine.store('toast') as { show?: (m: string, v?: string) => void };
            toast?.show?.(err.description || 'Unable to add item to cart.', 'error');
          }
        } finally {
          this.movingId = null;
        }
      },
      async addAllToCart() {
        if (this.movingAll || !this.items.length) return;
        const payloadItems = this.items
          .filter(item => item.available)
          .map(item => ({ id: this.getSelectedVariantId(item), quantity: 1 }))
          .filter((entry): entry is { id: number; quantity: number } => Boolean(entry.id));
        if (!payloadItems.length) return;
        this.movingAll = true;
        try {
          const res = await fetch('/cart/add.js', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ items: payloadItems }),
          });
          if (res.ok) {
            window.__theme?.emit('cart:added', await res.json());
            if (options.closeOnMove) this.close();
            window.dispatchEvent(new CustomEvent('cart-open'));
          } else {
            const err = (await res.json().catch(() => ({}))) as { description?: string };
            const toast = Alpine.store('toast') as { show?: (m: string, v?: string) => void };
            toast?.show?.(err.description || 'Some items could not be added.', 'error');
          }
        } finally {
          this.movingAll = false;
        }
      },
      async shareWishlist(pagePath = '/pages/wishlist') {
        const store = Alpine.store('wishlist') as WishlistStoreApi;
        const handles = store?.handles || [];
        if (!handles.length) return;
        const origin =
          typeof window !== 'undefined' && window.location ? window.location.origin : '';
        const shareUrl = `${origin}${pagePath}?items=${encodeURIComponent(handles.join(','))}`;
        const nav = typeof navigator !== 'undefined' ? navigator : undefined;
        if (nav && typeof nav.share === 'function') {
          try {
            await nav.share({ title: 'My Wishlist', url: shareUrl });
            return;
          } catch {
            // Fall back to clipboard copy on cancel/unsupported
          }
        }
        await window.__theme?.copyToClipboard(shareUrl, 'Wishlist link copied!');
      },
      formatMoney(cents: number): string {
        return formatMoney(cents, fallbackCurrency);
      },
    };
  }

  Alpine.data('wishlistDrawer', (fallbackCurrency = 'USD') =>
    createWishlistController(fallbackCurrency, { closeOnMove: true, initialLoading: false })
  );

  Alpine.data('mainWishlist', (fallbackCurrency = 'USD') => ({
    ...createWishlistController(fallbackCurrency, { closeOnMove: false, initialLoading: true }),
    async init() {
      if (typeof window !== 'undefined' && window.location?.search) {
        const params = new URLSearchParams(window.location.search);
        const raw = params.get('items');
        if (raw) {
          const store = Alpine.store('wishlist') as WishlistStoreApi;
          store?.addMany?.(raw.split(','));
        }
      }
      await this.loadProducts();
    },
    async load() {
      await this.loadProducts();
    },
  }));

  Alpine.data('floatingActions', () => ({
    open: false,
    showTop: false,
    init() {
      window.addEventListener(
        'scroll',
        () => {
          this.showTop = window.scrollY > 360;
        },
        { passive: true }
      );
    },
    scrollToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
  }));

  Alpine.data('promoPopup', (delaySeconds = 5, cooldownDays = 7, exitIntent = true) => ({
    open: false,
    init() {
      const shopify = (window as unknown as { Shopify?: { designMode?: boolean } }).Shopify;
      if (shopify?.designMode) return;
      const KEY = 'apex_promo_dismissed_at';
      const cooldownMs = cooldownDays * 86400000;
      try {
        const last = Number(localStorage.getItem(KEY) || 0);
        if (last && Date.now() - last < cooldownMs) return;
      } catch {
        // Ignore storage errors
      }
      window.setTimeout(() => {
        this.open = true;
      }, delaySeconds * 1000);
      if (exitIntent) {
        const onLeave = (e: MouseEvent) => {
          if (e.clientY <= 0 && !this.open) {
            this.open = true;
            document.removeEventListener('mouseout', onLeave);
          }
        };
        document.addEventListener('mouseout', onLeave);
      }
    },
    dismiss() {
      this.open = false;
      try {
        localStorage.setItem('apex_promo_dismissed_at', String(Date.now()));
      } catch {
        // Ignore storage errors
      }
    },
  }));

  Alpine.data('cookieConsent', () => ({
    visible: false,
    init() {
      try {
        if (!localStorage.getItem('apex_cookie_consent')) this.visible = true;
      } catch {
        this.visible = true;
      }
    },
    decide(accepted: boolean) {
      this.visible = false;
      try {
        localStorage.setItem('apex_cookie_consent', accepted ? 'accepted' : 'declined');
      } catch {
        // Ignore storage errors
      }
      const shopify = (
        window as unknown as {
          Shopify?: {
            customerPrivacy?: {
              setTrackingConsent: (consent: Record<string, boolean>, cb: () => void) => void;
            };
          };
        }
      ).Shopify;
      shopify?.customerPrivacy?.setTrackingConsent(
        { analytics: accepted, marketing: accepted, preferences: accepted },
        () => {}
      );
    },
  }));

  Alpine.data('ageGate', () => ({
    locked: false,
    denied: false,
    init() {
      const shopify = (window as unknown as { Shopify?: { designMode?: boolean } }).Shopify;
      if (shopify?.designMode) return;
      try {
        if (localStorage.getItem('apex_age_verified') !== 'true') {
          this.locked = true;
          document.body.style.overflow = 'hidden';
        }
      } catch {
        this.locked = true;
        document.body.style.overflow = 'hidden';
      }
    },
    confirm() {
      this.locked = false;
      document.body.style.overflow = '';
      try {
        localStorage.setItem('apex_age_verified', 'true');
      } catch {
        // Ignore storage errors
      }
    },
  }));

  Alpine.data(
    'aiAssistant',
    (
      greeting: string,
      endpointUrl: string,
      shippingAnswer: string,
      sizingAnswer: string,
      productHandle: string
    ) => ({
      open: false,
      input: '',
      loading: false,
      messages: [
        {
          role: 'assistant',
          text: greeting,
          products: [] as Array<{ id?: number; title: string; url: string }>,
        },
      ],
      async send(customText?: string) {
        const text = (customText || this.input).trim();
        if (!text || this.loading) return;
        this.input = '';
        this.messages.push({ role: 'user', text, products: [] });
        this.loading = true;
        this.$nextTick(() => {
          const log = (this.$refs as Record<string, HTMLElement>).log;
          if (log) log.scrollTop = log.scrollHeight;
        });
        try {
          if (endpointUrl) {
            const shopify = (window as unknown as { Shopify?: { shop?: string; locale?: string } })
              .Shopify;
            const res = await fetch(endpointUrl, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                message: text,
                shop: shopify?.shop || '',
                locale: shopify?.locale || 'en',
                productHandle: productHandle || '',
              }),
            });
            if (res.ok) {
              const data = (await res.json()) as {
                reply?: string;
                answer?: string;
                products?: Array<{ id?: number; title: string; url: string }>;
              };
              this.messages.push({
                role: 'assistant',
                text: data.reply || data.answer || 'Here is what I found.',
                products: Array.isArray(data.products) ? data.products : [],
              });
              return;
            }
          }
          const lower = text.toLowerCase();
          if (lower.includes('ship') || lower.includes('deliver') || lower.includes('return')) {
            this.messages.push({ role: 'assistant', text: shippingAnswer, products: [] });
          } else if (lower.includes('size') || lower.includes('fit')) {
            this.messages.push({ role: 'assistant', text: sizingAnswer, products: [] });
          } else {
            const res = await fetch(
              `/search/suggest.json?q=${encodeURIComponent(text)}&resources[type]=product&resources[limit]=3`
            );
            const data = (await res.json()) as {
              resources?: {
                results?: { products?: Array<{ id?: number; title: string; url: string }> };
              };
            };
            const products = data?.resources?.results?.products || [];
            this.messages.push({
              role: 'assistant',
              text: products.length
                ? 'Here are matching products from our catalog:'
                : 'I could not find an exact product match—try searching our catalog.',
              products,
            });
          }
        } catch {
          this.messages.push({
            role: 'assistant',
            text: 'Sorry, something went wrong. Please try again.',
            products: [],
          });
        } finally {
          this.loading = false;
          this.$nextTick(() => {
            const log = (this.$refs as Record<string, HTMLElement>).log;
            if (log) log.scrollTop = log.scrollHeight;
          });
        }
      },
    })
  );

  Alpine.data('demoShowcase', (initialView = 'sections') => ({
    activeView: initialView,
    demoStep: 2,
    headerVariant: 'logo-left',
    footerVariant: 'columns',
    radioStd: 'express',
    radioCard: 'standard',
    switchA: true,
    switchB: false,
    init() {
      const hash = window.location.hash.replace('#', '');
      if (['sections', 'cards', 'snippets'].includes(hash)) {
        this.activeView = hash;
      }
      window.addEventListener('hashchange', () => {
        const next = window.location.hash.replace('#', '');
        if (['sections', 'cards', 'snippets'].includes(next)) {
          this.activeView = next;
          (this.$el as HTMLElement).scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    },
    setView(view: string) {
      this.activeView = view;
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', '#' + view);
      }
    },
  }));

  Alpine.data('blockCountdown', (endDate: string) => ({
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00',
    expired: false,
    timer: null as number | null,
    init() {
      const target = new Date(endDate).getTime();
      if (Number.isNaN(target)) return;
      const tick = () => {
        const diff = target - Date.now();
        if (diff <= 0) {
          this.expired = true;
          if (this.timer) clearInterval(this.timer);
          return;
        }
        const pad = (n: number) => String(Math.floor(n)).padStart(2, '0');
        this.days = pad(diff / 86400000);
        this.hours = pad((diff / 3600000) % 24);
        this.minutes = pad((diff / 60000) % 60);
        this.seconds = pad((diff / 1000) % 60);
      };
      tick();
      this.timer = window.setInterval(tick, 1000);
    },
  }));

  Alpine.data('blockCounter', (target = 50000) => ({
    current: 0,
    target,
    started: false,
    init() {
      if (!('IntersectionObserver' in window)) {
        this.current = this.target;
        return;
      }
      const obs = new IntersectionObserver(
        entries => {
          if (entries[0].isIntersecting && !this.started) {
            this.started = true;
            obs.disconnect();
            const start = performance.now();
            const dur = 900;
            const step = (now: number) => {
              const p = Math.min(1, (now - start) / dur);
              this.current = Math.round(this.target * (1 - Math.pow(1 - p, 3)));
              if (p < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          }
        },
        { threshold: 0.2 }
      );
      obs.observe(this.$el as HTMLElement);
    },
  }));

  Alpine.data('quickOrderGrid', (rows: QuickOrderRow[]) => ({
    search: '',
    sortBy: 'title',
    submitting: false,
    rows,
    get filteredRows(): QuickOrderRow[] {
      const q = this.search.toLowerCase().trim();
      const list = this.rows.filter(
        r =>
          !q ||
          r.product.toLowerCase().includes(q) ||
          r.variant.toLowerCase().includes(q) ||
          r.sku.toLowerCase().includes(q)
      );
      if (this.sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
      if (this.sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
      return [...list].sort((a, b) => a.product.localeCompare(b.product));
    },
    get totalItems(): number {
      return this.rows.reduce((sum, r) => sum + Number(r.qty || 0), 0);
    },
    get totalCents(): number {
      return this.rows.reduce((sum, r) => sum + Number(r.qty || 0) * r.price, 0);
    },
    decrement(row: QuickOrderRow) {
      const step = Math.max(1, Number(row.step || 1));
      const min = Math.max(1, Number(row.min || 1));
      const cur = Number(row.qty || 0);
      if (cur <= 0) return;
      row.qty = cur <= min ? 0 : Math.max(0, cur - step);
    },
    increment(row: QuickOrderRow) {
      if (!row.available) return;
      const step = Math.max(1, Number(row.step || 1));
      const min = Math.max(1, Number(row.min || 1));
      const cur = Number(row.qty || 0);
      const next = cur === 0 ? min : cur + step;
      row.qty = row.max ? Math.min(Number(row.max), next) : next;
    },
    formatMoney(cents: number): string {
      return formatMoney(cents);
    },
    async submitBulk() {
      const items = this.rows
        .filter(r => Number(r.qty) > 0 && r.available)
        .map(r => ({ id: r.id, quantity: Number(r.qty) }));
      if (!items.length || this.submitting) return;
      this.submitting = true;
      try {
        const res = await fetch('/cart/add.js', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ items }),
        });
        if (res.ok) {
          window.__theme?.emit('cart:added', await res.json());
          this.rows.forEach(r => {
            r.qty = 0;
          });
          window.dispatchEvent(new CustomEvent('cart-open'));
        }
      } finally {
        this.submitting = false;
      }
    },
  }));

  Alpine.data('transferList', (initial: TransferItem[]) => ({
    available: initial,
    selected: [] as TransferItem[],
    adding: false,
    add(item: TransferItem) {
      this.available = this.available.filter(i => i.id !== item.id);
      this.selected.push(item);
    },
    remove(item: TransferItem) {
      this.selected = this.selected.filter(i => i.id !== item.id);
      this.available.push(item);
    },
    get totalCents(): number {
      return this.selected.reduce((sum, i) => sum + i.price, 0);
    },
    formatMoney(cents: number): string {
      return formatMoney(cents);
    },
    async addBundleToCart() {
      if (!this.selected.length || this.adding) return;
      this.adding = true;
      try {
        const items = this.selected.map(i => ({ id: i.id, quantity: 1 }));
        const res = await fetch('/cart/add.js', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ items }),
        });
        if (res.ok) {
          window.__theme?.emit('cart:added', await res.json());
          window.dispatchEvent(new CustomEvent('cart-open'));
        }
      } finally {
        this.adding = false;
      }
    },
  }));

  Alpine.data('cartDeliveryPicker', (date = '', slot = '', disableWeekends = true) => ({
    date,
    slot,
    disableWeekends,
    error: '',
    async save() {
      this.error = '';
      if (this.date && this.disableWeekends) {
        const day = new Date(this.date + 'T12:00:00').getDay();
        if (day === 0 || day === 6) {
          this.error = 'Weekend delivery is unavailable. Please choose a weekday.';
          this.date = '';
          return;
        }
      }
      await fetch('/cart/update.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          attributes: {
            'Delivery Date': this.date,
            'Delivery Time Slot': this.slot,
          },
        }),
      }).catch(() => {});
    },
  }));

  Alpine.data('cartGiftNote', (giftWrap = false, note = '', giftVariantId = '') => ({
    giftWrap,
    note,
    saving: false,
    async toggleGift() {
      this.saving = true;
      try {
        if (giftVariantId) {
          const vid = Number(giftVariantId);
          if (this.giftWrap) {
            await fetch('/cart/add.js', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ id: vid, quantity: 1 }),
            });
          } else {
            await fetch('/cart/change.js', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ id: String(vid), quantity: 0 }),
            }).catch(() => {});
          }
        }
        await fetch('/cart/update.js', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            attributes: { 'Gift Wrap': this.giftWrap ? 'Yes' : 'No' },
          }),
        });
        window.dispatchEvent(new CustomEvent('cart-refresh'));
        window.__theme?.emit('cart:updated');
      } finally {
        this.saving = false;
      }
    },
    async saveNote() {
      await fetch('/cart/update.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ note: this.note }),
      }).catch(() => {});
    },
  }));

  Alpine.data(
    'cartDiscount',
    (
      initialCodes: string[] = [],
      invalidMsg = 'This discount code could not be applied to your cart.',
      appliedMsg = 'Discount applied'
    ) => ({
      code: '',
      codes: initialCodes.filter(Boolean),
      applying: false,
      error: '',
      async applyCode() {
        const trimmed = this.code.trim();
        if (!trimmed || this.applying) return;
        this.error = '';
        if (this.codes.some(c => c.toLowerCase() === trimmed.toLowerCase())) {
          this.code = '';
          return;
        }
        this.applying = true;
        const previous = [...this.codes];
        const next = [...previous, trimmed];
        try {
          const res = await fetch('/cart/update.js', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({ discount: next.join(',') }),
          });
          if (!res.ok) {
            this.error = invalidMsg;
            return;
          }
          const cart = (await res.json()) as {
            discount_codes?: Array<{ code: string; applicable: boolean }>;
          };
          const matched = (cart.discount_codes || []).find(
            d => d.code.toLowerCase() === trimmed.toLowerCase()
          );
          if (matched && !matched.applicable) {
            this.error = invalidMsg;
            await fetch('/cart/update.js', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ discount: previous.join(',') }),
            }).catch(() => {});
            return;
          }
          this.codes = (cart.discount_codes || []).filter(d => d.applicable).map(d => d.code);
          this.code = '';
          const toast = Alpine.store('toast') as { show?: (m: string, v?: string) => void };
          toast?.show?.(`${appliedMsg}: ${trimmed}`, 'success');
          window.dispatchEvent(new CustomEvent('cart-refresh'));
          window.__theme?.emit('cart:updated', cart);
        } catch {
          this.error = invalidMsg;
        } finally {
          this.applying = false;
        }
      },
      async removeCode(targetCode: string) {
        if (this.applying) return;
        this.error = '';
        this.applying = true;
        const next = this.codes.filter(c => c.toLowerCase() !== targetCode.toLowerCase());
        try {
          const res = await fetch('/cart/update.js', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({ discount: next.join(',') }),
          });
          if (res.ok) {
            this.codes = next;
            window.dispatchEvent(new CustomEvent('cart-refresh'));
            window.__theme?.emit('cart:updated', await res.json());
          }
        } finally {
          this.applying = false;
        }
      },
    })
  );

  Alpine.data('mainCartPage', (sectionId: string) => ({
    updating: false,
    error: '',
    init() {
      window.addEventListener('cart-refresh', () => {
        void this.refreshCartPage();
      });
    },
    async updateQty(key: string, quantity: number) {
      if (this.updating) return;
      this.updating = true;
      this.error = '';
      try {
        const res = await fetch('/cart/change.js', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: key, quantity: Math.max(0, Number(quantity)) }),
        });
        if (!res.ok) {
          const data = (await res.json().catch(() => ({}))) as {
            description?: string;
            message?: string;
          };
          const msg = data.description || data.message || 'Unable to update cart quantity.';
          this.error = msg;
          const toast = Alpine.store('toast') as { show?: (m: string, v?: string) => void };
          toast?.show?.(msg, 'error');
        } else {
          window.__theme?.emit('cart:updated', await res.json());
        }
        await this.refreshCartPage();
      } finally {
        this.updating = false;
      }
    },
    async removeLine(key: string) {
      await this.updateQty(key, 0);
    },
    async saveForLater(key: string, handle: string, title: string) {
      const store = Alpine.store('wishlist') as { add?: (h: string, t?: string) => boolean };
      store?.add?.(handle, title);
      await this.updateQty(key, 0);
    },
    async refreshCartPage() {
      try {
        const res = await fetch(
          `${window.location.pathname}?sections=${encodeURIComponent(sectionId)}`
        );
        if (!res.ok) return;
        const data = (await res.json()) as Record<string, string>;
        const html = data[sectionId];
        if (!html) return;
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const nextWrap = doc.getElementById('main-cart-wrapper');
        const curWrap = document.getElementById('main-cart-wrapper');
        if (nextWrap && curWrap) {
          curWrap.innerHTML = nextWrap.innerHTML;
        }
      } catch {
        // Ignore transient network errors
      }
    },
  }));

  Alpine.data(
    'productCard',
    (
      variants: CardVariant[] = [],
      defaultLabel = 'Add to cart',
      soldOutLabel = 'Sold out',
      fallbackCurrency = 'USD'
    ) => {
      const initial = variants.find(v => v.available) || variants[0] || null;
      const initialOptions: Record<number, string> = {};
      if (initial) {
        (initial.options || []).forEach((val, idx) => {
          initialOptions[idx + 1] = val;
        });
      }
      return {
        variants,
        selectedOptions: initialOptions,
        activeVariant: initial,
        busy: false,
        added: false,
        defaultLabel,
        soldOutLabel,
        get currentImage(): string {
          return this.activeVariant?.image || '';
        },
        get currentPrice(): number {
          return this.activeVariant ? this.activeVariant.price : 0;
        },
        get currentCompareAt(): number {
          const cmp = this.activeVariant?.compare_at_price || 0;
          return cmp > this.currentPrice ? cmp : 0;
        },
        get hasSale(): boolean {
          return Boolean(this.currentCompareAt && this.currentCompareAt > this.currentPrice);
        },
        get isAvailable(): boolean {
          return Boolean(this.activeVariant?.available);
        },
        get buttonLabel(): string {
          if (this.busy) return 'Adding...';
          if (this.added) return 'Added!';
          return this.isAvailable ? this.defaultLabel : this.soldOutLabel;
        },
        isSelected(position: number, value: string): boolean {
          return this.selectedOptions[position] === value;
        },
        isOptionAvailable(position: number, value: string): boolean {
          return this.variants.some(
            v =>
              v.available &&
              v.options[position - 1] === value &&
              v.options.every(
                (opt, idx) =>
                  idx + 1 === position ||
                  !this.selectedOptions[idx + 1] ||
                  this.selectedOptions[idx + 1] === opt
              )
          );
        },
        selectOption(position: number, value: string): void {
          this.selectedOptions[position] = value;
          const match = this.variants.find(v =>
            v.options.every(
              (opt, idx) => !this.selectedOptions[idx + 1] || this.selectedOptions[idx + 1] === opt
            )
          );
          if (match) this.activeVariant = match;
        },
        formatMoney(cents: number): string {
          return formatMoney(cents, fallbackCurrency);
        },
        async addSelectedToCart(): Promise<void> {
          if (!this.activeVariant || !this.isAvailable || this.busy) return;
          this.busy = true;
          try {
            const res = await fetch('/cart/add.json', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ id: this.activeVariant.id, quantity: 1 }),
            });
            if (res.ok) {
              window.__theme?.emit('cart:added', await res.json());
              window.dispatchEvent(new CustomEvent('cart-open'));
              this.added = true;
              window.setTimeout(() => {
                this.added = false;
              }, 1400);
            } else {
              const err = (await res.json().catch(() => ({}))) as { description?: string };
              const toast = Alpine.store('toast') as { show?: (m: string, v?: string) => void };
              toast?.show?.(err.description || 'Unable to add item to cart.', 'error');
            }
          } finally {
            this.busy = false;
          }
        },
      };
    }
  );

  Alpine.data('quickAddBtn', (variantId: number, defaultLabel: string) => ({
    busy: false,
    label: defaultLabel,
    async add() {
      if (!variantId || this.busy) return;
      this.busy = true;
      this.label = 'Adding...';
      try {
        const res = await fetch('/cart/add.json', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: variantId, quantity: 1 }),
        });
        if (res.ok) {
          window.dispatchEvent(new CustomEvent('cart-open'));
          this.label = 'Added!';
          window.setTimeout(() => {
            this.label = defaultLabel;
          }, 1500);
        } else {
          this.label = defaultLabel;
        }
      } catch {
        this.label = defaultLabel;
      } finally {
        this.busy = false;
      }
    },
  }));

  Alpine.data('cartPopover', (count = 0, total = 0, fallbackCurrency = 'USD') => ({
    open: false,
    items: [] as Array<{
      key: string;
      url: string;
      image: string;
      product_title: string;
      quantity: number;
      final_price: number;
    }>,
    count,
    total,
    async toggle() {
      this.open = !this.open;
      if (this.open) await this.load();
    },
    async load() {
      try {
        const res = await fetch('/cart.json');
        const cart = (await res.json()) as {
          items?: Array<{
            key: string;
            url: string;
            image: string;
            product_title: string;
            quantity: number;
            final_price: number;
          }>;
          item_count?: number;
          total_price?: number;
        };
        this.items = cart.items || [];
        this.count = cart.item_count || 0;
        this.total = cart.total_price || 0;
      } catch {
        // Ignore transient network errors
      }
    },
    formatMoney(cents: number): string {
      return formatMoney(cents, fallbackCurrency);
    },
  }));

  Alpine.data('guidedQuiz', () => ({
    step: 1,
    answers: {} as Record<string, string>,
    choose(qKey: string, val: string) {
      this.answers[qKey] = val;
      if (this.step < 3) this.step++;
      else this.step = 4;
    },
    reset() {
      this.answers = {};
      this.step = 1;
    },
  }));

  Alpine.data('priceSlider', (minVal = 0, maxVal = 100, ceiling = 100) => ({
    minVal,
    maxVal,
    ceiling,
    clampMin() {
      if (Number(this.minVal) > Number(this.maxVal)) this.minVal = this.maxVal;
    },
    clampMax() {
      if (Number(this.maxVal) < Number(this.minVal)) this.maxVal = this.minVal;
    },
    submit() {
      const host = this as unknown as {
        $el: HTMLElement;
        applyFilters?: (form: HTMLFormElement | null) => void;
      };
      const form = host.$el.closest('form');
      window.setTimeout(() => {
        host.applyFilters?.(form);
      }, 0);
    },
  }));

  Alpine.data('infiniteLoader', (nextUrl: string) => ({
    init() {
      if (!nextUrl || !('IntersectionObserver' in window)) return;
      const host = this as unknown as { loadMore?: (url: string) => void; $el: HTMLElement };
      const obs = new IntersectionObserver(
        entries => {
          if (entries[0].isIntersecting) {
            obs.disconnect();
            host.loadMore?.(nextUrl);
          }
        },
        { rootMargin: '250px' }
      );
      obs.observe(host.$el);
    },
  }));

  Alpine.data('scrollSpy', () => ({
    activeId: '',
    init() {
      const root = (this as unknown as { $el?: HTMLElement }).$el;
      if (!root) return;
      const links = Array.from(root.querySelectorAll<HTMLElement>('[data-spy-target]'));
      const ids = links.map(l => l.dataset.spyTarget || '').filter(Boolean);
      if (!ids.length) return;
      this.activeId = ids[0];
      if (!('IntersectionObserver' in window)) return;
      const obs = new IntersectionObserver(
        entries => {
          const visible = entries.filter(e => e.isIntersecting);
          if (visible.length) {
            this.activeId = visible[0].target.id;
          }
        },
        { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
      );
      ids.forEach(id => {
        const target = document.getElementById(id);
        if (target) obs.observe(target);
      });
    },
    scrollTo(id: string) {
      const target = document.getElementById(id);
      if (!target) return;
      this.activeId = id;
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
  }));
}
