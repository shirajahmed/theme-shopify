/**
 * wishlist.ts — Pure localStorage persistence helpers for Wishlist
 */

export const WISHLIST_STORAGE_KEY = 'apex_wishlist_v1';

export function readWishlistHandles(): string[] {
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function writeWishlistHandles(handles: string[]): void {
  try {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(handles));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function toggleWishlistHandle(
  handles: string[],
  handle: string
): {
  next: string[];
  added: boolean;
} {
  if (!handle) return { next: handles, added: false };
  const exists = handles.includes(handle);
  const next = exists ? handles.filter(h => h !== handle) : [handle, ...handles];
  return { next, added: !exists };
}
