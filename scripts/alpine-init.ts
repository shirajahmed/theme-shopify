import Alpine from 'alpinejs';
import focus from '@alpinejs/focus';
import { readWishlistHandles, writeWishlistHandles, toggleWishlistHandle } from './utils/wishlist';

Alpine.plugin(focus);

// Reusable autosize directive for textareas (cart notes, contact forms)
Alpine.directive('autosize', el => {
  const resize = () => {
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  };
  el.addEventListener('input', resize);
  queueMicrotask(resize);
});

type ThemeMode = 'light' | 'dark' | 'system';

interface ToastItem {
  id: number;
  message: string;
  variant: 'info' | 'success' | 'warning' | 'error';
}

function resolveMode(mode: ThemeMode): 'light' | 'dark' {
  if (mode === 'system') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return mode;
}

Alpine.store('theme', {
  mode: (document.documentElement.dataset.themeMode as ThemeMode) || 'light',
  resolved: (document.documentElement.dataset.theme as 'light' | 'dark') || 'light',

  init() {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener('change', () => {
      if (this.mode === 'system') this.apply('system', false);
    });
  },

  setMode(next: ThemeMode) {
    this.apply(next, true);
  },

  toggle() {
    const next = this.resolved === 'dark' ? 'light' : 'dark';
    this.apply(next, true);
  },

  apply(mode: ThemeMode, persist: boolean) {
    const resolved = resolveMode(mode);
    this.mode = mode;
    this.resolved = resolved;
    document.documentElement.dataset.theme = resolved;
    document.documentElement.dataset.themeMode = mode;
    if (persist) {
      try {
        localStorage.setItem('apex-theme', mode);
      } catch {
        // Ignore storage restrictions
      }
    }
  },
});

let toastCounter = 0;

Alpine.store('toast', {
  items: [] as ToastItem[],

  show(message: string, variant: ToastItem['variant'] = 'info', duration = 3500) {
    const id = ++toastCounter;
    this.items.push({ id, message, variant });
    window.__theme?.announceToScreenReader(message);
    if (duration > 0) {
      setTimeout(() => this.dismiss(id), duration);
    }
  },

  dismiss(id: number) {
    this.items = this.items.filter((t: ToastItem) => t.id !== id);
  },
});

Alpine.store('wishlist', {
  handles: readWishlistHandles(),

  get count(): number {
    return this.handles.length;
  },

  has(handle: string): boolean {
    return this.handles.includes(handle);
  },

  toggle(handle: string, title?: string): boolean {
    const { next, added } = toggleWishlistHandle(this.handles, handle);
    this.handles = next;
    writeWishlistHandles(next);
    window.__theme?.emit('wishlist:updated', { handles: next, handle, added });
    const toast = Alpine.store('toast') as { show: (msg: string, variant?: string) => void };
    if (toast) {
      toast.show(
        added
          ? `${title ? title + ' saved' : 'Saved'} to wishlist`
          : `${title ? title + ' removed' : 'Removed'} from wishlist`,
        added ? 'success' : 'info'
      );
    }
    return added;
  },

  remove(handle: string): void {
    this.handles = this.handles.filter((h: string) => h !== handle);
    writeWishlistHandles(this.handles);
    window.__theme?.emit('wishlist:updated', { handles: this.handles, handle, added: false });
  },

  clear(): void {
    this.handles = [];
    writeWishlistHandles([]);
    window.__theme?.emit('wishlist:updated', { handles: [], added: false });
  },
});

// Make Alpine available globally for feature bundles before DOMContentLoaded
(window as Window & { Alpine: typeof Alpine }).Alpine = Alpine;

document.addEventListener('DOMContentLoaded', () => {
  Alpine.start();
});

// Shopify Theme Editor: re-initialize newly loaded section trees
document.addEventListener('shopify:section:load', (e: Event) => {
  const target = e.target as HTMLElement | null;
  if (target && typeof Alpine.initTree === 'function') {
    Alpine.initTree(target);
  }
});
