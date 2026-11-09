import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import { cart, cartTotal, useCart } from '@/shared/cart';
import { deptOf, getTitle, liveDepartments, money, PRICE_PER_TITLE, titlesIn, type Title } from '@/shared/catalog';
import { cartPage } from '@/shared/content';
import { AisleMosaic, ButtonLink, cn, container, Cover, ProductCard } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';
import { Link } from '@/shared/router';

/** Quanto tempo o "Removed from your cart. Undo" fica na tela (06). */
const UNDO_MS = 8_000;

type Ghost = { slug: string; at: number; until: number };

/** Sugestões de outros departamentos: o título mais novo de cada corredor que ainda não está no carrinho. */
function suggestions(items: string[]): Title[] {
  const inCart = new Set(items.map((s) => getTitle(s)?.dept));
  return liveDepartments()
    .filter((d) => !inCart.has(d.slug))
    .map((d) => titlesIn(d.slug).find((t) => !items.includes(t.slug)))
    .filter((t): t is Title => Boolean(t))
    .slice(0, 4);
}

/*
 * Carrinho com vários títulos (06): linhas (capa, departamento, título, formato, Qty 1, $19.00, Remove),
 * resumo amarelo fixo ao rolar, sugestões de outros corredores. Total = nº de títulos × $19, sempre com 2 casas.
 */
export function CartPage() {
  const items = useCart();
  const [ghosts, setGhosts] = useState<Ghost[]>([]);
  const undoRefs = useRef(new Map<string, HTMLButtonElement>());
  const focusUndo = useRef<string | null>(null);
  const total = money(cartTotal(items));

  // Cada linha removida some sozinha 8 s depois de removida.
  useEffect(() => {
    if (!ghosts.length) return;
    const next = Math.min(...ghosts.map((g) => g.until));
    const t = window.setTimeout(
      () => setGhosts((g) => g.filter((x) => x.until > Date.now())),
      Math.max(0, next - Date.now()) + 20,
    );
    return () => window.clearTimeout(t);
  }, [ghosts]);

  // Depois de remover, o foco vai para o "Undo" daquela linha (desfazer funciona pelo teclado).
  useEffect(() => {
    if (!focusUndo.current) return;
    undoRefs.current.get(focusUndo.current)?.focus();
    focusUndo.current = null;
  });

  const remove = (slug: string) => {
    const at = cart.remove(slug);
    setGhosts((g) => [...g.filter((x) => x.slug !== slug), { slug, at, until: Date.now() + UNDO_MS }]);
    focusUndo.current = slug;
  };
  const undo = (g: Ghost) => {
    cart.restore(g.slug, g.at);
    setGhosts((all) => all.filter((x) => x.slug !== g.slug));
  };

  // Linhas reais + linhas "removidas" na posição em que estavam.
  const rows: ({ kind: 'item'; slug: string } | { kind: 'ghost'; ghost: Ghost })[] = items.map((slug) => ({
    kind: 'item',
    slug,
  }));
  [...ghosts]
    .filter((g) => !items.includes(g.slug))
    .sort((a, b) => a.at - b.at)
    .forEach((g) => rows.splice(Math.min(g.at, rows.length), 0, { kind: 'ghost', ghost: g }));

  const empty = items.length === 0 && ghosts.length === 0;
  const others = suggestions(items);

  return (
    <main id="content">
      <section aria-labelledby="cart-title" className={cn(container, 'py-10 md:py-14')}>
        <h1 id="cart-title" className="flex flex-wrap items-baseline gap-x-4 display text-display-m text-primary">
          {cartPage.title}
          {!empty && (
            <span className="font-sans text-h3 font-bold text-ink not-italic">{cartPage.count(items.length)}</span>
          )}
        </h1>

        {empty ? (
          <div className="mt-8">
            <h2 className="text-h3 font-bold">{cartPage.empty.title}</h2>
            <p className="mt-2 text-body-m">{cartPage.empty.body}</p>
            <AisleMosaic className="mt-6 grid-cols-2 md:grid-cols-3" />
          </div>
        ) : (
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-12">
            <div>
              <ul className="border-t-2 border-ink">
                <AnimatePresence initial={false}>
                  {rows.map((r) =>
                    r.kind === 'item' ? (
                      <Line key={r.slug} slug={r.slug} onRemove={() => remove(r.slug)} />
                    ) : (
                      <motion.li
                        key={`ghost-${r.ghost.slug}`}
                        className="flex min-h-20 items-center justify-between gap-4 border-b-2 border-ink px-3"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: duration.fast, ease: easing.standard }}
                      >
                        <p role="status" className="text-body-m">
                          {cartPage.removed}
                        </p>
                        <button
                          ref={(el) => {
                            if (el) undoRefs.current.set(r.ghost.slug, el);
                            else undoRefs.current.delete(r.ghost.slug);
                          }}
                          type="button"
                          onClick={() => undo(r.ghost)}
                          className="inline-flex min-h-11 items-center px-2 text-body-l font-bold text-primary underline underline-offset-4"
                        >
                          {cartPage.undo}
                        </button>
                      </motion.li>
                    ),
                  )}
                </AnimatePresence>
              </ul>
              <Link
                href="/departments"
                className="mt-4 inline-flex min-h-11 items-center gap-2 text-body-l font-bold text-primary underline underline-offset-4"
              >
                <span aria-hidden>←</span> {cartPage.continue}
              </Link>
            </div>

            <aside
              aria-labelledby="summary-title"
              className="on-color border-2 border-ink bg-block-yellow p-5 md:p-7 lg:sticky lg:top-28"
            >
              <h2 id="summary-title" className="label">
                {cartPage.summary.label}
              </h2>
              <dl className="mt-4 flex flex-col gap-2 border-b-2 border-ink pb-4 text-body-m">
                <div className="flex justify-between gap-4">
                  <dt>{cartPage.summary.line(items.length)}</dt>
                  <dd className="tabular-nums">{total}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>{cartPage.summary.delivery}</dt>
                  <dd>{cartPage.summary.deliveryValue}</dd>
                </div>
              </dl>
              <p className="mt-4 flex items-baseline justify-between gap-4">
                <span className="text-h3 font-bold">{cartPage.summary.total}</span>
                <span className="display text-price-l text-primary tabular-nums">{total}</span>
              </p>
              {items.length > 0 ? (
                <ButtonLink href="/checkout" variant="dark" arrow className="mt-5 w-full">
                  {cartPage.summary.checkout(total)}
                </ButtonLink>
              ) : null}
              <p className="mt-4 text-body-s">{cartPage.summary.note}</p>
              <p className="mt-3 text-body-s">{cartPage.summary.refund}</p>
            </aside>
          </div>
        )}
      </section>

      {others.length > 0 && (
        <section aria-labelledby="others-title" className="bg-surface py-12 md:py-16">
          <div className={container}>
            <h2 id="others-title" className="display text-display-m text-primary">
              {cartPage.others}
            </h2>
            <ul className="-mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
              {others.map((t) => (
                <li key={t.slug} className="w-[78%] shrink-0 snap-start md:w-auto">
                  <ProductCard title={t} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </main>
  );
}

function Line({ slug, onRemove }: { slug: string; onRemove: () => void }) {
  const t = getTitle(slug)!;
  return (
    <motion.li
      layout="position"
      className="grid grid-cols-[3.5rem_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 border-b-2 border-ink py-4 md:grid-cols-[4rem_minmax(0,1fr)_auto_auto] md:px-3"
      exit={{ opacity: 0 }}
      transition={{ duration: duration.fast }}
    >
      <Link href={`/title/${t.slug}`} tabIndex={-1} aria-hidden className="row-span-2 md:row-span-1">
        <Cover title={t} decorative />
      </Link>
      <div className="min-w-0">
        <p className="label text-[0.75rem] text-primary">{deptOf(t).name}</p>
        <h2 className="text-h4 font-bold">
          <Link href={`/title/${t.slug}`} className="underline-offset-4 hover:underline">
            {t.title}
          </Link>
        </h2>
        <p className="text-body-s font-normal text-ink-soft">{cartPage.qty}</p>
      </div>
      <p className="text-h4 font-bold tabular-nums">{money(PRICE_PER_TITLE)}</p>
      <button
        type="button"
        onClick={onRemove}
        aria-label={cartPage.removeA11y(t.title)}
        className="col-start-2 inline-flex min-h-11 min-w-16 items-center justify-self-start text-body-s underline underline-offset-4 hover:text-primary md:col-start-auto md:justify-self-end"
      >
        {cartPage.remove}
      </button>
    </motion.li>
  );
}
