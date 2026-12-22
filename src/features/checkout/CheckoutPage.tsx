import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState } from 'react';

import { cartTotal, useCart } from '@/shared/cart';
import { getTitle, money, PRICE_PER_TITLE, type Title } from '@/shared/catalog';
import { BRAND, checkout } from '@/shared/content';
import { Button, ButtonLink, cn, Cover, ErrorIcon } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';
import { Link, useLocation } from '@/shared/router';

import { CheckoutError, newOrderRef, saveOrder, startCheckout } from './api';

type State = 'idle' | 'processing' | 'network' | 'unavailable' | 'invalid' | 'declined';

/*
 * Checkout 2thx (06). O cartão é digitado na página hospedada da 2thx, então aqui ficam o lado do lojista
 * (voltar ao carrinho, loja, valor, títulos, total) e o botão que abre a página segura, com os estados:
 * inicial · processando (sem clique duplo) · erro de rede · recusado (volta em /checkout?payment=declined).
 * Recusado e erro de rede mantêm o pedido e trocam o botão por "Try again".
 */
export function CheckoutPage() {
  const { search } = useLocation();
  const items = useCart();
  const declined = ['declined', 'failed', 'canceled'].includes(search.get('payment') ?? '');
  const [state, setState] = useState<State>(declined ? 'declined' : 'idle');
  const [summaryOpen, setSummaryOpen] = useState(false);
  const ref = useMemo(() => newOrderRef(), []);
  const busy = state === 'processing';
  const list = items.map(getTitle).filter((t): t is Title => Boolean(t));
  const total = money(cartTotal(items));

  const pay = async () => {
    if (busy || !items.length) return;
    setState('processing');
    saveOrder({ id: ref, items, total: cartTotal(items) });
    try {
      window.location.href = await startCheckout(ref, items);
    } catch (e) {
      setState(e instanceof CheckoutError ? e.reason : 'network');
    }
  };

  if (!list.length) {
    return (
      <main id="content" className="mx-auto flex min-h-svh max-w-[36rem] flex-col justify-center px-4 py-16">
        <Link href="/cart" className="inline-flex min-h-11 items-center text-body-m underline-offset-4 hover:underline">
          {checkout.back}
        </Link>
        <h1 className="mt-4 display text-display-m text-primary">{checkout.empty.title}</h1>
        <p className="mt-4 text-body-l">{checkout.empty.body}</p>
        <ButtonLink href="/departments" variant="dark" arrow className="mt-8 self-start">
          {checkout.empty.cta}
        </ButtonLink>
      </main>
    );
  }

  const alert =
    state === 'network' || state === 'unavailable' || state === 'invalid' || state === 'declined'
      ? checkout[state]
      : null;

  return (
    <main id="content" className="grid min-h-svh grid-rows-[auto_1fr] md:grid-cols-2 md:grid-rows-1">
      {/* Lado do lojista */}
      <div className="bg-bg px-4 pt-5 pb-6 md:px-8 md:pt-12 lg:pr-16 lg:pl-[max(3rem,calc(50vw-36rem))]">
        <Link href="/cart" className="inline-flex min-h-11 items-center text-body-m underline-offset-4 hover:underline">
          {checkout.back}
        </Link>
        <p className="mt-2 display text-h2 text-primary">{BRAND}</p>

        <button
          type="button"
          className="mt-4 flex min-h-14 w-full items-center justify-between border-y-2 border-ink text-body-l font-bold md:hidden"
          aria-expanded={summaryOpen}
          aria-controls="order-summary"
          onClick={() => setSummaryOpen((o) => !o)}
        >
          <span>{checkout.summaryToggle}</span>
          <span className="flex items-center gap-3 tabular-nums">
            {total}
            <span aria-hidden className={cn('transition-transform', summaryOpen && 'rotate-180')}>
              ▾
            </span>
          </span>
        </button>

        <div id="order-summary" className={cn('mt-6 md:block', !summaryOpen && 'hidden')}>
          <p className="text-body-s font-normal text-ink-soft">{checkout.payTo}</p>
          <p className="mt-2 display text-price-l tabular-nums">{total}</p>
          <ul className="mt-6 flex max-w-[30rem] flex-col gap-4">
            {list.map((t) => (
              <li key={t.slug} className="grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-3">
                <Cover title={t} decorative />
                <div className="min-w-0">
                  <p className="text-body-l leading-tight font-bold">{t.title}</p>
                  <p className="text-body-s font-normal text-ink-soft">{checkout.item}</p>
                </div>
                <p className="text-body-s tabular-nums">{money(PRICE_PER_TITLE)}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 flex max-w-[30rem] items-baseline justify-between gap-4 border-t-2 border-border-soft pt-4">
            <span className="text-body-l font-bold">{checkout.total}</span>
            <span className="text-body-l font-bold tabular-nums">{total}</span>
          </p>
        </div>
      </div>

      {/* Pagamento */}
      <div className="bg-surface px-4 pt-8 pb-16 md:px-8 md:pt-24 lg:pr-[max(3rem,calc(50vw-36rem))] lg:pl-16">
        <div className="max-w-[28rem]">
          <h1 className="display text-h1">{checkout.title}</h1>

          <AnimatePresence initial={false}>
            {alert && (
              <motion.div
                role="alert"
                className="overflow-hidden"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: duration.fast, ease: easing.standard }}
              >
                <div className="mt-6 flex gap-3 border-2 border-error bg-error-bg p-4">
                  <ErrorIcon className="mt-1 size-5 text-error" />
                  <div>
                    <p className="text-body-l font-bold text-error">{alert.title}</p>
                    <p className="mt-1 text-body-s">{alert.body}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <p className="mt-6 text-body-m">{checkout.body}</p>

          <Button onClick={pay} loading={busy} arrow className="mt-8 w-full">
            <span role={busy ? 'status' : undefined}>
              {busy ? checkout.processing : state === 'idle' ? checkout.pay(total) : checkout.retry(total)}
            </span>
          </Button>

          <p className="mt-5 flex gap-2.5 text-body-s font-normal text-ink-soft">
            <svg aria-hidden viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0" fill="none" stroke="currentColor">
              <rect x="3" y="7" width="10" height="7" strokeWidth="1.5" />
              <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" strokeWidth="1.5" />
            </svg>
            {checkout.secure}
          </p>
          <p className="mt-3 text-body-s font-normal text-ink-soft">
            {checkout.terms[0]}
            <Link href="/terms" className="underline underline-offset-4 hover:text-ink">
              {checkout.terms[1]}
            </Link>
            {checkout.terms[2]}
            <Link href="/refunds" className="underline underline-offset-4 hover:text-ink">
              {checkout.terms[3]}
            </Link>
            {checkout.terms[4]}
          </p>
        </div>
      </div>
    </main>
  );
}
