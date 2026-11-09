import { describe, expect, it } from 'vitest';

import { CART_TTL_MS, cartTotal, parseCart } from './cart';

const now = 1_800_000_000_000;
const raw = (items: unknown, savedAt = now) => JSON.stringify({ items, savedAt });

describe('carrinho', () => {
  it('lê os slugs salvos e ignora títulos que saíram do catálogo', () => {
    expect(parseCart(raw(['pack-light', 'nao-existe', 'budget-in-a-weekend']), now)).toEqual([
      'pack-light',
      'budget-in-a-weekend',
    ]);
  });

  it('quantidade sempre 1: remove duplicados', () => {
    expect(parseCart(raw(['pack-light', 'pack-light']), now)).toEqual(['pack-light']);
  });

  it('expira depois de 30 dias', () => {
    expect(parseCart(raw(['pack-light'], now - CART_TTL_MS + 1000), now)).toEqual(['pack-light']);
    expect(parseCart(raw(['pack-light'], now - CART_TTL_MS - 1000), now)).toEqual([]);
  });

  it('dado corrompido vira carrinho vazio', () => {
    expect(parseCart('{oops', now)).toEqual([]);
    expect(parseCart(raw('pack-light'), now)).toEqual([]);
    expect(parseCart(null, now)).toEqual([]);
  });

  it('total = nº de títulos × $19', () => {
    expect(cartTotal(['a', 'b', 'c'])).toBe(57);
    expect(cartTotal([])).toBe(0);
  });
});
