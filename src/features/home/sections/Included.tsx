import ereaderImg from '@/assets/photos/ereader-on-books.jpg';
import { home } from '@/shared/content';
import { Reveal, Section } from '@/shared/design-system';

/*
 * "What comes with every title" (06): mosaico de blocos de cor desiguais sobre o azul.
 * 1440: 1 bloco grande (PDF + EPUB) + 3 menores. 390: empilhado em 3 faixas desiguais.
 */
export function Included() {
  const c = home.included;
  return (
    <Section labelledBy="included-title" className="on-color bg-block-blue">
      <Reveal as="h2" className="display text-display-m text-on-dark" id="included-title">
        {c.title}
      </Reveal>
      <Reveal i={1} className="mt-10 grid grid-cols-2 md:mt-12 lg:grid-cols-[1fr_0.62fr_0.42fr]">
        {/* PDF + EPUB: o bloco grande, foto do leitor digital e o semicírculo azul recortando o canto. */}
        <div className="relative col-span-2 overflow-hidden bg-block-yellow p-5 md:p-7 lg:col-span-1 lg:row-span-2 lg:flex lg:min-h-[34rem] lg:flex-col lg:justify-end">
          <img
            src={ereaderImg}
            alt={c.formats.photoAlt}
            width={768}
            height={1024}
            loading="lazy"
            decoding="async"
            className="relative aspect-[4/3] w-full border-2 border-ink object-cover object-[50%_22%] md:aspect-[16/9] lg:aspect-auto lg:min-h-0 lg:flex-1"
          />
          <span
            aria-hidden
            className="absolute -top-16 right-[-3rem] z-10 size-40 rounded-full bg-block-blue md:-top-24 md:right-0 md:size-56"
          />
          <h3 className="relative mt-6 display text-[length:clamp(3rem,2rem+4vw,5.5rem)] leading-[0.9] lg:mt-7">
            {c.formats.title}
          </h3>
          <p className="relative mt-3 max-w-[34rem] text-body-m">{c.formats.body}</p>
        </div>
        <div className="col-span-1 bg-block-pink p-5 md:p-7 lg:col-span-2 lg:flex lg:flex-col lg:justify-end">
          <h3 className="aisle text-[1.375rem] md:text-h3">{c.worksheets.title}</h3>
          <p className="mt-2 text-body-s md:text-body-m">{c.worksheets.body}</p>
        </div>
        <div className="relative col-span-1 bg-block-red p-5 md:p-7 lg:order-last lg:flex lg:min-h-[13rem] lg:flex-col lg:justify-end">
          <span
            aria-hidden
            className="absolute top-5 right-5 size-0 border-x-[1.75rem] border-b-[2.75rem] border-x-transparent border-b-block-yellow md:top-7 md:right-7"
          />
          <h3 className="mt-14 text-h4 font-bold lg:mt-0">{c.weekend.title}</h3>
          <p className="mt-2 text-body-s md:text-body-m">{c.weekend.body}</p>
        </div>
        <div className="col-span-2 bg-block-black p-5 text-block-yellow md:p-7 lg:col-span-1 lg:flex lg:min-h-[13rem] lg:flex-col lg:justify-end">
          <h3 className="aisle text-[1.375rem] md:text-h3">{c.updates.title}</h3>
          <p className="mt-2 text-body-s md:text-body-m">{c.updates.body}</p>
        </div>
      </Reveal>
    </Section>
  );
}
