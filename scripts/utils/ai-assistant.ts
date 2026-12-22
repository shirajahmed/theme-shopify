/**
 * ai-assistant.ts — Intent matching & local storefront query helpers for AI Assistant fallback
 */

export interface AssistantReply {
  text: string;
  searchQuery?: string;
}

export function buildFallbackReply(
  input: string,
  shippingInfo: string,
  sizingInfo: string
): AssistantReply {
  const q = input.toLowerCase().trim();
  if (!q) return { text: 'Ask me about products, sizing, or shipping!' };

  if (q.includes('ship') || q.includes('deliver') || q.includes('return')) {
    return { text: shippingInfo };
  }
  if (q.includes('size') || q.includes('fit') || q.includes('chart')) {
    return { text: sizingInfo };
  }
  return {
    text: `Here are storefront matches for "${input.trim()}":`,
    searchQuery: input.trim(),
  };
}
