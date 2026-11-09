import { PRICE, stickyBar } from '@/shared/content';
import { ButtonLink } from '@/shared/design-system';
import { StickyBuyBar } from '@/shell/StickyBuyBar';

import { Counter } from './sections/Counter';
import { Hero } from './sections/Hero';
import { Included } from './sections/Included';
import { Inside } from './sections/Inside';
import { Faq, ForYou, PriceAndRefund } from './sections/Offer';

// Home = vitrine da loja (06): herói + mosaico, On the Counter, o que vem, amostra, para quem é, preço,
// reembolso e FAQ. Nada de ranking, depoimento ou número de clientes (03).
export function HomePage() {
  return (
    <>
      <main id="content">
        <Hero />
        <Counter />
        <Included />
        <Inside />
        <ForYou />
        <PriceAndRefund />
        <Faq />
      </main>
      <StickyBuyBar watch={['#hero-cta', '#price']}>
        <p>
          <span className="block display text-h2 leading-none text-primary">{PRICE}</span>
          <span className="block text-body-s">{stickyBar.home.meta}</span>
        </p>
        <ButtonLink href="/departments" variant="dark" size="sm" arrow>
          {stickyBar.home.cta}
        </ButtonLink>
      </StickyBuyBar>
    </>
  );
}
