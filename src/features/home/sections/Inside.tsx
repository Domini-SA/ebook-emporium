import type { ReactNode } from 'react';

import { getTitle } from '@/shared/catalog';
import { home } from '@/shared/content';
import { ButtonLink, cn, Cover, Reveal, Section } from '@/shared/design-system';

const SHEET_ROTATIONS = ['-rotate-[5deg]', '-rotate-[1deg]', 'rotate-[2deg]', 'rotate-[6deg]'];
const SHEET_TOPS = ['border-t-block-yellow', 'border-t-block-red', 'border-t-block-pink', 'border-t-block-blue'];

function Sheet({ i, book, title, children }: { i: number; book: string; title: string; children: ReactNode }) {
  return (
    <div
      className={cn(
        'absolute top-[12%] w-[34%] border-2 border-t-[6px] border-ink bg-bg p-[2.2%] shadow-[6px_6px_0_rgb(16_16_20/0.25)]',
        SHEET_ROTATIONS[i],
        SHEET_TOPS[i],
      )}
      style={{ left: `${6 + i * 19}%`, zIndex: i + 1 }}
    >
      <p className="truncate label text-[0.5rem] text-ink-soft md:text-[0.625rem]">{book}</p>
      <p className="mt-1 text-[0.75rem] leading-tight font-bold md:text-body-l">{title}</p>
      <div className="mt-2">{children}</div>
    </div>
  );
}

const Line = ({ w }: { w: string }) => <span className={cn('block h-1.5 bg-border-soft', w)} />;

function Checklist({ checked }: { checked: number }) {
  return (
    <ul className="flex flex-col gap-1.5 md:gap-2.5">
      {[0, 1, 2, 3, 4, 5].map((n) => (
        <li key={n} className="flex items-center gap-1.5">
          <span className={cn('size-2 shrink-0 border-[1.5px] border-ink md:size-3', n < checked && 'bg-primary')} />
          <Line w={['w-full', 'w-4/5', 'w-11/12', 'w-3/5', 'w-4/5', 'w-2/3'][n]!} />
        </li>
      ))}
    </ul>
  );
}

/*
 * Look inside (06): a amostra como leque de folhas impressas do título (lista, plano, mapa de sobras, lista
 * de compras) sobre o bloco azul. Desenho vetorial próprio, sem imagem. 390: folhas escalonadas na diagonal.
 */
export function Inside() {
  const t = getTitle(home.inside.slug)!;
  const [pantry, plan, leftovers, shopping] = home.inside.sheets;
  return (
    <Section labelledBy="inside-title">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-16">
        <div>
          <Reveal as="h2" id="inside-title" className="display text-display-m text-primary">
            {home.inside.title}
          </Reveal>
          <Reveal as="p" i={1} className="mt-5 text-body-m">
            {home.inside.body}
          </Reveal>
          <Reveal as="p" i={2} className="mt-4 text-body-s font-normal text-ink-soft">
            {home.inside.note}
          </Reveal>
          <Reveal i={3} className="mt-6">
            <ButtonLink href={`/samples/${t.slug}.pdf`} download variant="outline" arrow className="w-full sm:w-auto">
              {home.inside.cta}
            </ButtonLink>
          </Reveal>
        </div>

        <Reveal i={1}>
          <div
            role="img"
            aria-label={home.inside.sheetsLabel}
            className="on-color relative aspect-[4/3] overflow-hidden bg-block-blue"
          >
            <Sheet i={0} book={t.title} title={pantry!}>
              <Checklist checked={3} />
            </Sheet>
            <Sheet i={1} book={t.title} title={plan!}>
              <div className="grid grid-cols-[1fr_0.35fr] gap-1 md:gap-1.5">
                {[0, 1, 2, 3, 4].map((n) => (
                  <span key={n} className="contents">
                    <span className={cn('h-3 border-[1.5px] border-ink md:h-6', n % 2 === 0 && 'bg-block-yellow')} />
                    <span className="h-3 border-[1.5px] border-ink md:h-6" />
                  </span>
                ))}
              </div>
            </Sheet>
            <Sheet i={2} book={t.title} title={leftovers!}>
              <svg viewBox="0 0 100 90" className="w-full" aria-hidden>
                <path d="M22 18 32 64M32 64l50 18M22 18l56 24" className="stroke-ink" strokeWidth="1.5" fill="none" />
                <circle cx="22" cy="18" r="11" className="fill-block-red stroke-ink" strokeWidth="1.5" />
                <circle cx="32" cy="64" r="11" className="fill-block-blue stroke-ink" strokeWidth="1.5" />
                <circle cx="78" cy="42" r="7" className="fill-block-yellow stroke-ink" strokeWidth="1.5" />
              </svg>
            </Sheet>
            <Sheet i={3} book={t.title} title={shopping!}>
              <Checklist checked={0} />
            </Sheet>
            <div className="absolute bottom-[-8%] left-[2%] z-10 w-[22%] -rotate-[4deg]">
              <Cover title={t} decorative />
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
