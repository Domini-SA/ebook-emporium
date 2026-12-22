// O browser só manda os títulos e a referência do pedido: preço e credenciais ficam no servidor (server/checkout.mjs).
export const ORDER_KEY = 'ebookemporium:order';

export type CheckoutResponse = { status?: string; code?: string; checkout_url?: string; message?: string };

/*
 * Por que o pagamento não abriu, para a tela dizer a coisa certa:
 * network = não chegou no nosso servidor · unavailable = servidor respondeu mas não consegue cobrar agora
 * (sem credenciais, provedor recusou) · invalid = pedido recusado (título que não existe mais).
 */
export type CheckoutFailure = 'network' | 'unavailable' | 'invalid';

export class CheckoutError extends Error {
  constructor(readonly reason: CheckoutFailure) {
    super(reason);
  }
}
export type SavedOrder = { id: string; items: string[]; total: number };

export const newOrderRef = (now = Date.now(), rand = Math.random()) =>
  `EM-${now.toString(36).toUpperCase()}-${Math.floor(100 + rand * 900)}`;

export async function startCheckout(ref: string, items: string[], fetcher: typeof fetch = fetch): Promise<string> {
  let res: Response;
  try {
    res = await fetcher('/api/checkout', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ items, ref }),
    });
  } catch {
    throw new CheckoutError('network');
  }
  const data = (await res.json().catch(() => ({}))) as CheckoutResponse;
  if (res.status === 400) throw new CheckoutError('invalid');
  if (!res.ok || !data.checkout_url) throw new CheckoutError('unavailable');
  return data.checkout_url;
}

export function saveOrder(order: SavedOrder) {
  try {
    window.sessionStorage.setItem(ORDER_KEY, JSON.stringify(order));
  } catch {
    // navegação privada sem storage: a referência volta na URL de retorno (?ref=)
  }
}

export function readOrder(): SavedOrder | null {
  try {
    const o = JSON.parse(window.sessionStorage.getItem(ORDER_KEY) ?? 'null') as SavedOrder | null;
    return o && typeof o.id === 'string' && Array.isArray(o.items) ? o : null;
  } catch {
    return null;
  }
}
