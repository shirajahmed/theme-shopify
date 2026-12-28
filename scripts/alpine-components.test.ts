import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect, vi, beforeEach } from 'vitest';

const { registered, alpineMock } = vi.hoisted(() => {
  const map: Record<string, (...args: unknown[]) => unknown> = {};
  const mock = {
    data: vi.fn((name: string, fn: (...args: unknown[]) => unknown) => {
      map[name] = fn;
    }),
    store: vi.fn(() => ({
      handles: [] as string[],
      remove: vi.fn(),
      clear: vi.fn(),
      prune: vi.fn(),
      addMany: vi.fn(),
      add: vi.fn(),
      show: vi.fn(),
    })),
  };
  return { registered: map, alpineMock: mock };
});

vi.mock('alpinejs', () => ({
  default: alpineMock,
}));

import { registerAlpineComponents } from './alpine-components';
import { registerCartDrawer } from './cart-drawer';
import { registerPredictiveSearch } from './predictive-search';
import { registerQuickView } from './quick-view';
import { registerCollectionFilters } from './collection-filters';
import { registerProductGallery } from './product-gallery';

function registerAll() {
  registerAlpineComponents();
  registerCartDrawer(alpineMock as never);
  registerPredictiveSearch(alpineMock as never);
  registerQuickView(alpineMock as never);
  registerCollectionFilters(alpineMock as never);
  registerProductGallery(alpineMock as never);
}

describe('Alpine components & Liquid attribute safety', () => {
  beforeEach(() => {
    for (const k of Object.keys(registered)) delete registered[k];
    (globalThis as Record<string, unknown>).document = {
      body: { style: { overflow: '' } },
      querySelectorAll: vi.fn(() => []),
      getElementById: vi.fn(() => null),
      addEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    };
    (globalThis as Record<string, unknown>).window = {
      addEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
      localStorage: { getItem: () => null, setItem: vi.fn() },
      setTimeout: vi.fn(),
      __theme: { emit: vi.fn(), initFocusTrap: vi.fn(() => vi.fn()) },
    };
    (globalThis as Record<string, unknown>).fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ items: [], item_count: 0, total_price: 0 }),
    });
  });

  it('registers all drawer and modal components closed by default and opens/closes cleanly', async () => {
    registerAll();

    const cart = registered.cartDrawer() as {
      open: boolean;
      $nextTick: (cb: () => void) => void;
      $refs: Record<string, HTMLElement>;
      openDrawer: () => Promise<void>;
      close: () => void;
    };
    cart.$nextTick = cb => cb();
    cart.$refs = {};
    expect(cart.open).toBe(false);
    await cart.openDrawer();
    expect(cart.open).toBe(true);
    cart.close();
    expect(cart.open).toBe(false);

    const drawer = registered.wishlistDrawer('USD') as {
      open: boolean;
      $nextTick: (cb: () => void) => void;
      $refs: Record<string, HTMLElement>;
      openDrawer: () => Promise<void>;
      close: () => void;
    };
    drawer.$nextTick = cb => cb();
    drawer.$refs = {};
    expect(drawer.open).toBe(false);
    await drawer.openDrawer();
    expect(drawer.open).toBe(true);
    drawer.close();
    expect(drawer.open).toBe(false);

    const search = registered.predictiveSearch() as { open: boolean; close: () => void };
    expect(search.open).toBe(false);
    search.close();
    expect(search.open).toBe(false);

    const quickView = registered.quickView() as { open: boolean; closeQuickView: () => void };
    expect(quickView.open).toBe(false);
    quickView.closeQuickView();
    expect(quickView.open).toBe(false);

    const mobileMenu = registered.mobileMenu() as { open: boolean; closeMenu: () => void };
    expect(mobileMenu.open).toBe(false);
    mobileMenu.closeMenu();
    expect(mobileMenu.open).toBe(false);

    const promo = registered.promoPopup() as { open: boolean };
    expect(promo.open).toBe(false);

    const ageGate = registered.ageGate() as { locked: boolean };
    expect(ageGate.locked).toBe(false);

    const cookie = registered.cookieConsent() as { visible: boolean };
    expect(cookie.visible).toBe(false);

    const filters = registered.collectionFilters() as { mobileOpen: boolean };
    expect(filters.mobileOpen).toBe(false);

    const gallery = registered.productGallery() as { zoomOpen: boolean };
    expect(gallery.zoomOpen).toBe(false);

    const ai = registered.aiAssistant('Hi', '', '', '', '') as { open: boolean };
    expect(ai.open).toBe(false);
  });

  it('handles cartDiscount apply, invalid code revert, and remove via /cart/update.js', async () => {
    registerAll();

    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ discount_codes: [{ code: 'SAVE10', applicable: true }] }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          discount_codes: [
            { code: 'SAVE10', applicable: true },
            { code: 'BADCODE', applicable: false },
          ],
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ discount_codes: [{ code: 'SAVE10', applicable: true }] }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ discount_codes: [] }),
      });
    (globalThis as Record<string, unknown>).fetch = fetchMock;

    const discount = registered.cartDiscount([], 'Invalid code', 'Applied') as {
      code: string;
      codes: string[];
      error: string;
      applyCode: () => Promise<void>;
      removeCode: (c: string) => Promise<void>;
    };

    discount.code = 'SAVE10';
    await discount.applyCode();
    expect(discount.error).toBe('');
    expect(discount.codes).toEqual(['SAVE10']);
    expect(discount.code).toBe('');

    discount.code = 'BADCODE';
    await discount.applyCode();
    expect(discount.error).toBe('Invalid code');
    expect(discount.codes).toEqual(['SAVE10']);

    await discount.removeCode('SAVE10');
    expect(discount.codes).toEqual([]);
  });

  it('loads featured collection products in cartDrawer.loadUpsells() even when cart is empty', async () => {
    registerAll();

    (globalThis as Record<string, unknown>).document = {
      body: { style: { overflow: '' } },
      querySelector: vi.fn((selector: string) =>
        selector === '.cart-upsells'
          ? {
              dataset: {
                source: 'smart',
                collection: 'all',
                limit: '3',
                showEmpty: 'true',
              },
            }
          : null
      ),
      querySelectorAll: vi.fn(() => []),
      getElementById: vi.fn(() => null),
      addEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    };

    (globalThis as Record<string, unknown>).fetch = vi.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        products: [
          {
            id: 101,
            title: 'Featured Tee',
            handle: 'featured-tee',
            images: [{ src: 'https://cdn.shopify.com/tee.jpg' }],
            variants: [{ id: 1001, available: true, price: '29.50' }],
          },
          {
            id: 102,
            title: 'Sold Out Hat',
            handle: 'sold-out-hat',
            images: [],
            variants: [{ id: 1002, available: false, price: '15.00' }],
          },
        ],
      }),
    });

    const cart = registered.cartDrawer() as {
      upsells: Array<{ id: number; title: string; price: number; url: string }>;
      loadUpsells: () => Promise<void>;
    };
    await cart.loadUpsells();

    expect(cart.upsells).toHaveLength(1);
    expect(cart.upsells[0]).toMatchObject({
      id: 101,
      title: 'Featured Tee',
      price: 2950,
      url: '/products/featured-tee',
    });
  });

  it('prunes 404 wishlist handles, supports bulk addAllToCart, and surfaces cart stock errors', async () => {
    const pruneFn = vi.fn();
    const showToast = vi.fn();
    alpineMock.store.mockImplementation(((name: string) => {
      if (name === 'wishlist') {
        return {
          handles: ['valid-tee', 'deleted-hat'],
          remove: vi.fn(),
          clear: vi.fn(),
          prune: pruneFn,
          addMany: vi.fn(),
          add: vi.fn(),
        };
      }
      return { show: showToast };
    }) as never);

    registerAll();

    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => ({
          id: 50,
          title: 'Valid Tee',
          handle: 'valid-tee',
          url: '/products/valid-tee',
          price: 2000,
          available: true,
          featured_image: '',
          variants: [
            { id: 501, title: 'S', available: false },
            { id: 502, title: 'M', available: true },
          ],
        }),
      })
      .mockResolvedValueOnce({
        ok: false,
        status: 404,
        json: async () => ({}),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ items: [{ id: 502, quantity: 1 }] }),
      })
      .mockResolvedValueOnce({
        ok: false,
        status: 422,
        json: async () => ({ description: 'Only 1 available in stock.' }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ items: [], item_count: 0, total_price: 0 }),
      });
    (globalThis as Record<string, unknown>).fetch = fetchMock;

    const wishlist = registered.wishlistDrawer('USD') as {
      items: Array<{ id: number }>;
      selectedVariants: Record<number, number>;
      loadProducts: () => Promise<void>;
      addAllToCart: () => Promise<void>;
    };
    await wishlist.loadProducts();
    expect(pruneFn).toHaveBeenCalledWith(['deleted-hat']);
    expect(wishlist.items).toHaveLength(1);
    expect(wishlist.selectedVariants[50]).toBe(502);

    await wishlist.addAllToCart();
    expect(fetchMock).toHaveBeenCalledWith(
      '/cart/add.js',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ items: [{ id: 502, quantity: 1 }] }),
      })
    );

    const cart = registered.cartDrawer() as {
      error: string;
      updateQuantity: (key: string, qty: number) => Promise<void>;
    };
    await cart.updateQuantity('502:abc', 99);
    expect(cart.error).toBe('Only 1 available in stock.');
    expect(showToast).toHaveBeenCalledWith('Only 1 available in stock.', 'error');
  });

  it('switches productCard variants, updates price/image, and loads quickView from .js JSON', async () => {
    registerAll();

    const card = registered.productCard(
      [
        {
          id: 1,
          options: ['Black', 'S'],
          available: true,
          price: 2000,
          compare_at_price: 2500,
          image: 'https://cdn.shopify.com/black.jpg',
        },
        {
          id: 2,
          options: ['White', 'M'],
          available: true,
          price: 2400,
          compare_at_price: null,
          image: 'https://cdn.shopify.com/white.jpg',
        },
      ],
      'Add to cart',
      'Sold out',
      'USD'
    ) as {
      activeVariant: { id: number };
      currentPrice: number;
      currentImage: string;
      hasSale: boolean;
      selectOption: (pos: number, val: string) => void;
    };

    expect(card.activeVariant.id).toBe(1);
    expect(card.currentPrice).toBe(2000);
    expect(card.hasSale).toBe(true);
    card.selectOption(1, 'White');
    card.selectOption(2, 'M');
    expect(card.activeVariant.id).toBe(2);
    expect(card.currentPrice).toBe(2400);
    expect(card.currentImage).toBe('https://cdn.shopify.com/white.jpg');
    expect(card.hasSale).toBe(false);

    (globalThis as Record<string, unknown>).fetch = vi.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        id: 99,
        title: 'Apex Jacket',
        handle: 'apex-jacket',
        vendor: 'Apex',
        url: '/products/apex-jacket',
        available: true,
        price: 9000,
        compare_at_price: 12000,
        images: ['https://cdn.shopify.com/a.jpg', 'https://cdn.shopify.com/b.jpg'],
        featured_image: 'https://cdn.shopify.com/a.jpg',
        options: [
          { name: 'Color', position: 1, values: ['Black', 'Sand'] },
          { name: 'Size', position: 2, values: ['M', 'L'] },
        ],
        variants: [
          {
            id: 901,
            title: 'Black / M',
            options: ['Black', 'M'],
            available: true,
            price: 9000,
            compare_at_price: 12000,
            featured_image: { src: 'https://cdn.shopify.com/a.jpg' },
          },
          {
            id: 902,
            title: 'Sand / L',
            options: ['Sand', 'L'],
            available: true,
            price: 9500,
            compare_at_price: 12000,
            featured_image: { src: 'https://cdn.shopify.com/b.jpg' },
          },
        ],
      }),
    });

    const qv = registered.quickView() as {
      open: boolean;
      activeImageIndex: number;
      displayPrice: number;
      savePercent: number;
      $nextTick: (cb: () => void) => void;
      openQuickView: (url: string, trigger: HTMLElement) => Promise<void>;
      selectOption: (pos: number, val: string) => void;
    };
    qv.$nextTick = cb => cb();
    await qv.openQuickView('/products/apex-jacket', { focus: vi.fn() } as unknown as HTMLElement);
    expect(qv.open).toBe(true);
    expect(qv.savePercent).toBe(25);
    qv.selectOption(1, 'Sand');
    qv.selectOption(2, 'L');
    expect(qv.displayPrice).toBe(9500);
    expect(qv.activeImageIndex).toBe(1);
  });

  it('registers every named Alpine component referenced in Liquid templates', () => {
    registerAll();

    const dirs = ['layout', 'sections', 'snippets', 'blocks'];
    const xDataPattern = /x-data\s*=\s*"([^"]*)"/g;
    const missing: string[] = [];

    for (const dir of dirs) {
      const fullDir = path.resolve(process.cwd(), dir);
      if (!fs.existsSync(fullDir)) continue;
      for (const file of fs.readdirSync(fullDir)) {
        if (!file.endsWith('.liquid')) continue;
        const content = fs.readFileSync(path.join(fullDir, file), 'utf8');
        let match: RegExpExecArray | null;
        while ((match = xDataPattern.exec(content)) !== null) {
          const expr = match[1].trim();
          if (!expr || expr.startsWith('{')) continue;
          const name = expr.split('(')[0].trim();
          if (!(name in registered)) {
            missing.push(`${dir}/${file}: ${name}`);
          }
        }
      }
    }

    expect(missing).toEqual([]);
  });

  it('has zero <, >, or => characters inside Alpine HTML attributes in Liquid templates', () => {
    const dirs = ['layout', 'sections', 'snippets', 'blocks'];
    const attrPattern =
      /(x-data|x-show|x-init|x-effect|x-text|x-if|@[a-zA-Z0-9_.-]+|:[a-zA-Z0-9_.-]+)\s*=\s*"([^"]*)"/g;
    const violations: string[] = [];

    for (const dir of dirs) {
      const fullDir = path.resolve(process.cwd(), dir);
      if (!fs.existsSync(fullDir)) continue;
      for (const file of fs.readdirSync(fullDir)) {
        if (!file.endsWith('.liquid')) continue;
        const content = fs.readFileSync(path.join(fullDir, file), 'utf8');
        let match: RegExpExecArray | null;
        while ((match = attrPattern.exec(content)) !== null) {
          const val = match[2];
          if (val.includes('<') || val.includes('>') || val.includes('=>')) {
            violations.push(`${dir}/${file} (${match[1]}): ${val.slice(0, 80)}`);
          }
          if (/\{\{[^}]*\|\s*json\s*\}\}/.test(val)) {
            violations.push(`${dir}/${file} (${match[1]} unescaped | json): ${val.slice(0, 80)}`);
          }
        }
      }
    }

    expect(violations).toEqual([]);
  });
});
