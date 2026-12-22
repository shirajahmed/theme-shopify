/**
 * Shared TypeScript types for the theme
 */

export interface CartItem {
  id: number;
  variant_id: number;
  product_id: number;
  title: string;
  quantity: number;
  price: number;
  line_price: number;
  image: string;
  url: string;
  vendor: string;
  properties: Record<string, string>;
}

export interface Cart {
  token: string;
  item_count: number;
  total_price: number;
  items: CartItem[];
}

export interface ProductVariant {
  id: number;
  title: string;
  price: number;
  compare_at_price: number | null;
  available: boolean;
  sku: string;
  featured_image: { src: string; alt: string } | null;
  options: string[];
}

export interface ThemeSettings {
  color_primary: string;
  color_accent: string;
  cart_type: 'drawer' | 'page' | 'notification';
  page_width: number;
}

// Extend Window for theme globals
declare global {
  interface Window {
    Alpine: typeof import('alpinejs').default;
    __theme: {
      announceToScreenReader: (msg: string, priority?: 'polite' | 'assertive') => void;
      initFocusTrap: (el: HTMLElement) => () => void;
      on: (event: string, handler: (detail?: unknown) => void) => () => void;
      emit: (event: string, detail?: unknown) => void;
      mq: (query: string) => boolean;
      copyToClipboard: (text: string, label?: string) => Promise<boolean>;
    };
    Shopify: {
      shop: string;
      locale: string;
      currency: { active: string; rate: string };
      theme: { id: number; name: string };
    };
  }
}
