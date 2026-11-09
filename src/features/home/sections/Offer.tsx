import { home, PRICE } from '@/shared/content';
import { ButtonLink, cn, container, FaqList, Reveal, Section } from '@/shared/design-system';

// Escada de placas de corredor (06): três tamanhos, recuo crescente.
const STEPS = [
  'bg-block-black text-on-dark w-full md:w-[66%] text-display-m',
  'bg-block-yellow text-ink w-[94%] ml-[6%] md:ml-[14%] md:w-[54%] text-h1',
  'bg-block-blue text-on-dark w-[88%] ml-[12%] md:ml-[36%] md:w-[59%] text-h1',
];

export function ForYou() {
  return (
    <Section labelledBy="for-you-title" className="on-color bg-block-pink">
      <Reveal as="h2" id="for-you-title" className="label">
        {home.forYou.eyebrow}
      </Reveal>
      <ul className="mt-6">
        {home.forYou.lines.map((l, i) => (
          <Reveal as="li" i={i} key={l} className={cn('px-5 py-5 display md:px-8 md:py-7', STEPS[i])}>
            {l}
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

/** Preço e o que inclui (amarelo) ao lado do reembolso de 14 dias (preto). */
export function PriceAndRefund() {
  return (
    <section id="price" aria-labelledby="price-title" className="grid md:grid-cols-2">
      <div className="on-color bg-block-yellow py-16 md:py-24">
        <div className={cn(container, 'md:mr-0 md:ml-auto md:max-w-[42.75rem] md:pr-12')}>
          <h2 id="price-title" className="label">
            {home.price.label}
          </h2>
          <p className="mt-4 flex items-end gap-3">
            <span className="display text-price-xl text-primary">{PRICE}</span>
            <span className="pb-2 text-h4 leading-tight font-bold">
              {home.price.per[0]}
              <br />
              {home.price.per[1]}
            </span>
          </p>
          <ul className="mt-6 flex flex-col gap-3">
            {home.price.items.map((it) => (
              <li key={it} className="flex items-center gap-3 text-body-l">
                <span aria-hidden className="size-3.5 shrink-0 bg-ink" />
                {it}
              </li>
            ))}
          </ul>
          <ButtonLink href="/departments" variant="dark" arrow className="mt-8 w-full sm:w-auto">
            {home.price.cta}
          </ButtonLink>
        </div>
      </div>
      <div className="on-color bg-block-black py-16 text-on-dark md:py-24">
        <div className={cn(container, 'md:mr-auto md:ml-0 md:max-w-[42.75rem] md:pl-12')}>
          <p className="label text-block-yellow">{home.refund.eyebrow}</p>
          <h2 className="mt-4 display text-display-m">{home.refund.title}</h2>
          <p className="mt-5 max-w-[34rem] text-body-m">{home.refund.body}</p>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <Section id="faq" labelledBy="faq-title" className="scroll-mt-16">
      <Reveal as="h2" id="faq-title" className="display text-display-m text-primary">
        {home.faq.title}
      </Reveal>
      <Reveal i={1} className="mt-8 max-w-[52rem]">
        <FaqList items={home.faq.items} />
      </Reveal>
    </Section>
  );
}
