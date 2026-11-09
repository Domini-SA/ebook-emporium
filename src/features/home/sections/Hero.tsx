import { motion } from 'motion/react';

import { getTitle, type Title } from '@/shared/catalog';
import { home, PRICE } from '@/shared/content';
import { AisleMosaic, ButtonLink, cn, container, CoverFan } from '@/shared/design-system';
import { cascade, cascadeItem } from '@/shared/motion/tokens';

const pick = (slugs: string[]) => slugs.map(getTitle).filter((t): t is Title => Boolean(t));
// Capas do leque: cinco departamentos (05). No celular, três.
const FAN = pick([
  'budget-in-a-weekend',
  'weeknight-dinners-sorted',
  'better-meetings',
  'pack-light',
  'start-sketching',
]);
const FAN_MOBILE = pick(['budget-in-a-weekend', 'better-meetings', 'start-sketching']);

export function PriceBlock({ className, ctaId }: { className?: string; ctaId?: string }) {
  return (
    <div className={cn('on-color flex flex-col bg-block-yellow p-5 md:p-7', className)}>
      <p className="label">{home.buy.label}</p>
      <p className="mt-3 flex items-end gap-3">
        <span className="display text-price-xl text-primary">{PRICE}</span>
        <span className="pb-2 text-h4 leading-tight font-bold">
          {home.buy.per[0]}
          <br />
          {home.buy.per[1]}
        </span>
      </p>
      <p className="mt-3 text-body-m">{home.buy.body}</p>
      <ButtonLink
        id={ctaId}
        href="#aisles"
        variant="dark"
        arrow
        className="mt-6 w-full md:mt-auto lg:w-auto lg:self-start xl:w-full"
      >
        {home.buy.cta}
      </ButtonLink>
    </div>
  );
}

/*
 * Herói (06): "Every department. One roof." em Display/XL (é o LCP, texto HTML), e embaixo três colunas:
 * bloco de compra amarelo | mosaico 2×3 dos departamentos | leque de capas sobre o vermelho.
 * 768: compra + leque lado a lado, mosaico 3×2 embaixo. 390: leque, compra, mosaico 2×3.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pt-6 pb-16 md:pt-10 md:pb-24">
      <motion.div className={container} variants={cascade} initial="hidden" animate="shown">
        <h1 id="hero-title" className="display text-display-xl text-primary">
          {home.title.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </h1>

        <motion.div
          variants={cascadeItem}
          className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:mt-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)_minmax(0,1.1fr)]"
        >
          <PriceBlock ctaId="hero-cta" className="order-2 md:order-1" />

          <nav
            aria-label={home.mosaicLabel}
            id="aisles"
            className="order-3 scroll-mt-24 md:col-span-2 lg:order-2 lg:col-span-1"
          >
            <AisleMosaic className="grid-cols-2 md:grid-cols-3 lg:h-full lg:grid-cols-2" />
          </nav>

          <div className="relative order-1 overflow-hidden bg-block-red md:order-2 lg:order-3">
            <CoverFan
              items={FAN}
              label={home.fanLabel}
              className="mx-auto hidden aspect-[1/1] w-full max-w-[34rem] md:block"
            />
            <CoverFan
              items={FAN_MOBILE}
              label={home.fanLabel}
              size={34}
              spread={62}
              className="mx-auto aspect-[5/3.4] w-full md:hidden"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
