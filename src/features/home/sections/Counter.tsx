import { counterPicks, deptOf } from '@/shared/catalog';
import { home, PRICE } from '@/shared/content';
import { ButtonLink, cn, Cover, Reveal, Section } from '@/shared/design-system';
import { Link } from '@/shared/router';

// Larguras diferentes na prateleira: as capas não ficam alinhadas como numa grade (06).
const widths = ['w-[30%]', 'w-[24%]', 'w-[25%]', 'w-[21%]'];

/*
 * On the Counter (06): o bloco amarelo do editor + uma prateleira com 4 capas de tamanhos diferentes sobre a
 * tábua preta, cada uma com etiqueta de preço. Seleção assumida da loja, sem "mais vendidos" (01, 03).
 * 390: 3 capas e legenda única.
 */
export function Counter() {
  const picks = counterPicks().slice(0, 4);
  return (
    <Section id="counter" labelledBy="counter-title" className="scroll-mt-16 pt-4 md:pt-8">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-0">
        <Reveal className="on-color flex flex-col bg-block-yellow p-5 md:p-7 lg:min-h-[28rem]">
          <p className="label">{home.counter.eyebrow}</p>
          <h2 id="counter-title" className="mt-4 display text-display-m text-primary">
            {home.counter.title[0]}
            <br />
            {home.counter.title[1]}
          </h2>
          <p className="mt-5 text-body-m">{home.counter.body}</p>
          <ButtonLink href="/departments" variant="dark" arrow className="mt-8 w-full lg:mt-auto">
            {home.counter.cta}
          </ButtonLink>
        </Reveal>

        <Reveal i={1} className="lg:pl-6">
          <ul className="flex items-end gap-3 border-b-[12px] border-ink px-1 md:gap-5 md:px-4 lg:min-h-[23rem]">
            {picks.map((t, i) => (
              <li key={t.slug} className={cn('relative', widths[i], i === 3 && 'hidden md:block')}>
                <Link
                  href={`/title/${t.slug}`}
                  tabIndex={-1}
                  aria-hidden
                  className="block transition-transform duration-(--motion-duration-fast) hover:-translate-y-1"
                >
                  <Cover title={t} decorative />
                </Link>
                <span
                  aria-hidden
                  className="absolute -top-3 -right-2 rotate-6 bg-ink px-2 py-1 display text-[1rem] text-block-yellow md:text-[1.25rem]"
                >
                  {PRICE}
                </span>
              </li>
            ))}
          </ul>
          <ul className="mt-3 flex gap-3 px-1 md:gap-5 md:px-4">
            {picks.map((t, i) => (
              <li key={t.slug} className={cn(widths[i], i === 3 && 'hidden md:block')}>
                <Link
                  href={`/title/${t.slug}`}
                  className="block text-body-s leading-tight font-bold underline-offset-4 hover:underline md:text-body-m"
                >
                  {t.title}
                </Link>
                <p className="mt-1 label text-[0.75rem] text-primary">{deptOf(t).name}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
