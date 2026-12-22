import { describe, it, expect } from 'vitest';
import { buildFallbackReply } from './ai-assistant';

describe('buildFallbackReply', () => {
  it('routes shipping and sizing queries and creates product search queries for others', () => {
    const ship = buildFallbackReply('How fast is shipping?', 'Free over $75', 'True to size');
    expect(ship.text).toBe('Free over $75');
    expect(ship.searchQuery).toBeUndefined();

    const size = buildFallbackReply('What size fits best?', 'Free over $75', 'True to size');
    expect(size.text).toBe('True to size');

    const prod = buildFallbackReply('black jacket', 'Free over $75', 'True to size');
    expect(prod.searchQuery).toBe('black jacket');
  });
});
