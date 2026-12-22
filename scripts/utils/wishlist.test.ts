import { describe, it, expect } from 'vitest';
import { toggleWishlistHandle } from './wishlist';

describe('toggleWishlistHandle', () => {
  it('adds a handle when not present and removes it when toggled again', () => {
    const first = toggleWishlistHandle([], 'classic-tee');
    expect(first.added).toBe(true);
    expect(first.next).toEqual(['classic-tee']);

    const second = toggleWishlistHandle(first.next, 'classic-tee');
    expect(second.added).toBe(false);
    expect(second.next).toEqual([]);
  });
});
