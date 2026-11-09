import { describe, expect, it, vi } from 'vitest';

import { newOrderRef, startCheckout } from './api';

describe('checkout api', () => {
  it('gera a referência do pedido com o prefixo EM-', () => {
    expect(newOrderRef(1_700_000_000_000, 0.5)).toMatch(/^EM-[0-9A-Z]+-\d{3}$/);
  });

  it('manda só os títulos e a referência (nunca o preço) e devolve o checkout_url', async () => {
    const fetcher = vi.fn(async () => new Response(JSON.stringify({ checkout_url: 'https://pay.test/x' })));
    const url = await startCheckout('EM-1', ['pack-light', 'budget-in-a-weekend'], fetcher as unknown as typeof fetch);
    expect(url).toBe('https://pay.test/x');
    const body = JSON.parse((fetcher.mock.calls[0] as unknown as [string, RequestInit])[1].body as string);
    expect(body).toEqual({ items: ['pack-light', 'budget-in-a-weekend'], ref: 'EM-1' });
  });

  it('falha quando o servidor não está configurado (503)', async () => {
    const fetcher = vi.fn(async () => new Response(JSON.stringify({ code: 'not_configured' }), { status: 503 }));
    await expect(startCheckout('EM-1', ['pack-light'], fetcher as unknown as typeof fetch)).rejects.toThrow();
  });
});
