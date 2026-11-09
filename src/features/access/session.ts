// Sessão simulada no navegador. Na versão real, o link mágico traz um token assinado e o servidor libera a
// biblioteca com os pedidos pagos daquele e-mail (o webhook do 2thx grava os pedidos).
import { getTitle } from '@/shared/catalog';

const KEY = 'ebookemporium:access';
const OWNED = 'ebookemporium:owned';

export type Session = { email: string; since: string };

/** FICTÍCIO: títulos da biblioteca de demonstração (os mesmos do carrinho do 06). */
export const DEMO_OWNED = ['weeknight-dinners-sorted', 'budget-in-a-weekend', 'pack-light'];

export function readSession(): Session | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

export function writeSession(email: string) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ email, since: new Date().toISOString() }));
  } catch {
    // Navegação privada sem storage: a biblioteca abre só nesta visita.
  }
}

export function clearSession() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // ignora
  }
}

/** Guarda os títulos de um pedido pago neste navegador (simulação do que o servidor faria). */
export function rememberOwned(items: string[]) {
  try {
    const all = new Set([...readOwned(), ...items]);
    window.localStorage.setItem(OWNED, JSON.stringify([...all]));
  } catch {
    // sem storage
  }
}

export function readOwned(): string[] {
  try {
    const list = JSON.parse(window.localStorage.getItem(OWNED) ?? '[]') as unknown;
    return Array.isArray(list) ? list.filter((s): s is string => typeof s === 'string' && Boolean(getTitle(s))) : [];
  } catch {
    return [];
  }
}

/** Mais recentes primeiro (08: a biblioteca mostra os pedidos mais novos em cima). */
export const libraryTitles = () => {
  const owned = readOwned();
  return (owned.length ? [...owned].reverse() : DEMO_OWNED).filter((s) => Boolean(getTitle(s)));
};
