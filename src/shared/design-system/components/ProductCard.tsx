import { useEffect, useRef, useState, type Ref } from 'react';

import { cart, useCart } from '@/shared/cart';
import { deptOf, type Title } from '@/shared/catalog';
import { common, FORMATS, PRICE, toast as toastCopy } from '@/shared/content';
import { Link } from '@/shared/router';
import { toast } from '@/shared/toast';

import { cn } from '../cn';
import { Button, ButtonLink, Check } from './Button';
import { Cover } from './Cover';

/** Tempo do estado "Adding…": curto, só para o clique ter resposta visível (07, Button loading). */
const ADD_DELAY = 450;

/** Adiciona ao carrinho sem sair da página; depois vira "In cart" (que leva ao carrinho). */
export function useAdd(slug: string) {
  const items = useCart();
  const [adding, setAdding] = useState(false);
  const t = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(t.current), []);
  const inCart = items.includes(slug);
  const add = () => {
    if (adding || inCart) return;
    setAdding(true);
    t.current = window.setTimeout(() => {
      cart.add(slug);
      setAdding(false);
      toast.show(toastCopy.added);
    }, ADD_DELAY);
  };
  return { inCart, adding, add, count: items.length };
}

export function AddButton({
  title,
  label = common.add,
  size = 'sm',
  className,
  buttonRef,
}: {
  title: Title;
  label?: string;
  size?: 'sm' | 'md';
  className?: string;
  buttonRef?: Ref<HTMLButtonElement>;
}) {
  const { inCart, adding, add } = useAdd(title.slug);
  if (inCart) {
    return (
      <ButtonLink
        href="/cart"
        variant="outline"
        size={size}
        aria-label={common.inCartA11y(title.title)}
        className={className}
      >
        <Check />
        {common.inCart}
      </ButtonLink>
    );
  }
  return (
    <Button
      ref={buttonRef}
      size={size}
      arrow
      loading={adding}
      onClick={add}
      aria-label={adding ? undefined : label === common.add ? common.addA11y(title.title) : undefined}
      className={className}
    >
      {adding ? common.adding : label}
    </Button>
  );
}

/*
 * Product Card (07): capa + departamento + título + formato + preço + adicionar.
 * Clicar na capa ou no título abre o produto; o botão adiciona sem sair da página. Hover: bloco amarelo.
 */
export function ProductCard({
  title,
  className,
  headingLevel = 'h3',
  linkRef,
}: {
  title: Title;
  className?: string;
  headingLevel?: 'h2' | 'h3';
  linkRef?: Ref<HTMLAnchorElement>;
}) {
  const dept = deptOf(title);
  const href = `/title/${title.slug}`;
  const H = headingLevel;
  return (
    <article
      className={cn(
        'group relative flex h-full flex-col border-2 border-ink bg-bg p-4 transition-colors duration-(--motion-duration-fast) hover:bg-block-yellow md:p-5',
        className,
      )}
    >
      {/* A capa também abre o produto, mas fica fora da ordem de tab (o título é o link). */}
      <Link href={href} tabIndex={-1} aria-hidden className="block w-[72%]">
        <Cover title={title} decorative />
      </Link>
      <p className="mt-4 label text-primary group-hover:text-ink">{dept.name}</p>
      <H className="mt-1 text-h4 font-bold">
        <Link ref={linkRef} href={href} className="underline-offset-4 hover:underline">
          {title.title}
        </Link>
      </H>
      <p className="mt-1 text-body-s font-normal text-ink-soft group-hover:text-ink">
        {FORMATS} · {common.pages(title.pages)}
      </p>
      <div className="mt-auto flex items-end justify-between gap-3 pt-5">
        <p className="display text-price-l text-primary">{PRICE}</p>
        <AddButton title={title} className="min-w-[6.5rem]" />
      </div>
    </article>
  );
}
