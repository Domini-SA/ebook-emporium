import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useId, useRef, useState, type FormEvent } from 'react';

import { useCart } from '@/shared/cart';
import { liveDepartments } from '@/shared/catalog';
import { nav } from '@/shared/content';
import { Arrow, cn, container } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';
import { Link, navigate, useLocation } from '@/shared/router';

function CartIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={cn('size-6 shrink-0', className)} fill="none" stroke="currentColor">
      <path d="M2.5 4h3l2.2 10.2h10.6L20.5 7H7" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="9.5" cy="19" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="16.5" cy="19" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function SearchIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={cn('size-4 shrink-0', className)} fill="none" stroke="currentColor">
      <circle cx="8.5" cy="8.5" r="5.75" strokeWidth="2" />
      <path d="m13 13 4.5 4.5" strokeWidth="2.25" />
    </svg>
  );
}

/** Selo redondo de quantidade (o único raio "full" do 07). */
function Badge({ n }: { n: number }) {
  return (
    <span
      aria-hidden
      className="inline-flex size-6 items-center justify-center rounded-full border-2 border-ink bg-block-yellow text-[0.875rem] leading-none font-bold tabular-nums"
    >
      {n}
    </span>
  );
}

// Desktop: logo, departamentos, On the Counter, Your Library, busca e carrinho com contagem.
// Mobile: logo, carrinho e Menu; o menu abre em tela cheia azul com os departamentos como placas (07).
export function Nav() {
  const { path, search } = useLocation();
  const items = useCart();
  // O menu guarda a rota em que abriu: trocar de rota fecha sem efeito extra.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  const toggle = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const searchId = useId();
  const [q, setQ] = useState(path === '/search' ? (search.get('q') ?? '') : '');

  // Menu aberto: trava a rolagem, Esc fecha e o foco volta para o botão.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const btn = toggle.current;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenOn(null);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      btn?.focus();
    };
  }, [open]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    navigate(`/search?q=${encodeURIComponent(q.trim())}`);
  };

  const link =
    'relative inline-flex min-h-11 items-center text-body-l font-bold text-ink underline-offset-[6px] decoration-2 hover:underline';
  const close = () => setOpenOn(null);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-bg">
      <div className={cn(container, 'flex min-h-16 items-center justify-between gap-4 md:min-h-20 lg:gap-8')}>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center display text-[1.125rem] whitespace-nowrap text-primary sm:text-[1.375rem] md:text-[1.75rem]"
          aria-label={`${nav.brand}, home`}
        >
          {nav.brand}
        </Link>

        <nav aria-label="Main" className="hidden flex-1 lg:block">
          <ul className="flex items-center gap-7">
            <li>
              <Link href="/departments" className={link} aria-current={path === '/departments' ? 'page' : undefined}>
                {nav.departments}
              </Link>
            </li>
            <li>
              <a href={path === '/' ? '#counter' : '/#counter'} className={link}>
                {nav.counter}
              </a>
            </li>
            <li>
              <Link href="/access" className={link} aria-current={path === '/access' ? 'page' : undefined}>
                {nav.library}
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-2 md:gap-5">
          <form role="search" onSubmit={submit} className="hidden lg:block">
            <label htmlFor={searchId} className="sr-only">
              {nav.searchLabel}
            </label>
            <div className="flex min-h-11 w-[15rem] items-center gap-2 border-2 border-ink px-3 focus-within:border-primary xl:w-[16.5rem]">
              <SearchIcon />
              <input
                id={searchId}
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={nav.searchPlaceholder}
                className="min-w-0 flex-1 bg-transparent text-body-s placeholder:font-normal placeholder:text-ink-soft focus:outline-none"
              />
            </div>
          </form>

          <Link
            href="/cart"
            aria-label={nav.cartA11y(items.length)}
            aria-current={path === '/cart' ? 'page' : undefined}
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 text-body-l font-bold"
          >
            <CartIcon />
            <span aria-hidden className="hidden md:inline">
              {nav.cart}
            </span>
            <Badge n={items.length} />
          </Link>

          <button
            ref={toggle}
            type="button"
            className="-mr-2 inline-flex min-h-11 items-center gap-2 px-2 text-body-l font-bold lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpenOn(open ? null : path)}
          >
            <span aria-hidden className="relative block h-3 w-5">
              <span
                className={cn(
                  'absolute inset-x-0 top-0 h-0.5 bg-ink transition-transform duration-(--motion-duration-base)',
                  open && 'translate-y-[5px] rotate-45',
                )}
              />
              <span
                className={cn(
                  'absolute inset-x-0 bottom-0 h-0.5 bg-ink transition-transform duration-(--motion-duration-base)',
                  open && '-translate-y-[5px] -rotate-45',
                )}
              />
            </span>
            {open ? nav.close : nav.menu}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            className="on-color fixed inset-x-0 top-[calc(4rem+2px)] bottom-0 z-40 overflow-y-auto bg-block-blue text-on-dark md:top-[calc(5rem+2px)] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : duration.base, ease: easing.standard }}
          >
            <div className={cn(container, 'flex min-h-full flex-col pt-6 pb-10')}>
              <p className="label text-block-yellow">{nav.menuDepartments}</p>
              <ul className="mt-3 flex flex-col">
                {liveDepartments().map((d) => (
                  <li key={d.slug} className="border-b-2 border-on-dark">
                    <Link
                      href={`/departments/${d.slug}`}
                      onClick={close}
                      className="flex min-h-14 items-center justify-between gap-4 aisle text-[1.75rem]"
                    >
                      {d.name}
                      <Arrow className="size-6" />
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="mt-6 flex flex-col">
                <li>
                  <a href="/#counter" onClick={close} className="flex min-h-14 items-center text-h4 font-bold">
                    {nav.counter}
                  </a>
                </li>
                <li>
                  <Link href="/access" onClick={close} className="flex min-h-14 items-center text-h4 font-bold">
                    {nav.library}
                  </Link>
                </li>
                <li>
                  <Link href="/search" onClick={close} className="flex min-h-14 items-center text-h4 font-bold">
                    {nav.search}
                  </Link>
                </li>
              </ul>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
