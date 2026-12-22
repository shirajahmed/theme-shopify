/**
 * theme.ts — Global theme entry point
 *
 * Philosophy: minimal JS. Only load what's needed globally.
 * Section-specific JS is split into separate bundles (see esbuild.config.js).
 */

import { initLazyImages } from './utils/lazy-images';
import { initFocusTrap } from './utils/focus-trap';
import { announceToScreenReader } from './utils/accessibility';
import { initScrollReveal } from './utils/scroll-reveal';

document.documentElement.classList.replace('no-js', 'js');
initLazyImages();
initScrollReveal();

document.addEventListener('shopify:section:load', (e: Event) => {
  const target = e.target as ParentNode | null;
  if (target) initScrollReveal(target);
});

function on(event: string, handler: (detail?: unknown) => void): () => void {
  const listener = (e: Event) => handler((e as CustomEvent).detail);
  document.addEventListener(event, listener);
  return () => document.removeEventListener(event, listener);
}

function emit(event: string, detail?: unknown): void {
  document.dispatchEvent(new CustomEvent(event, { detail, bubbles: true }));
  window.dispatchEvent(new CustomEvent(event, { detail }));
}

function mq(query: string): boolean {
  return typeof window !== 'undefined' && window.matchMedia(query).matches;
}

async function copyToClipboard(text: string, label = 'Copied to clipboard'): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    const toast = window.Alpine?.store('toast') as
      | { show: (msg: string, variant?: string) => void }
      | undefined;
    toast?.show(label, 'success');
    return true;
  } catch {
    return false;
  }
}

window.__theme = {
  announceToScreenReader,
  initFocusTrap,
  on,
  emit,
  mq,
  copyToClipboard,
};
