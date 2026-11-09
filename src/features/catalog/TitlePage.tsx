import { motion } from 'motion/react';

import { deptOf, getTitle, readingHours, titlesIn } from '@/shared/catalog';
import { common, PRICE, product, stickyBar } from '@/shared/content';
import {
  AddButton,
  Button,
  ButtonLink,
  Check,
  cn,
  container,
  ContentRow,
  Cover,
  FaqList,
  ProductCard,
  Reveal,
  toneBg,
  useAdd,
} from '@/shared/design-system';
import { cascade, cascadeItem } from '@/shared/motion/tokens';
import { StickyBuyBar } from '@/shell/StickyBuyBar';

import { Breadcrumb } from './parts';

/*
 * Página do título (06): tudo o que falta para decidir — o que tem dentro, formato, para quem é e para quem
 * não é, preço e reembolso — e adicionar ao carrinho. Preço, formato e reembolso visíveis sem rolar em 1440.
 */
export function TitlePage({ slug }: { slug: string }) {
  const t = getTitle(slug)!;
  const dept = deptOf(t);
  const more = titlesIn(t.dept)
    .filter((x) => x.slug !== t.slug)
    .slice(0, 4);
  const d = product.details;
  const rows: [string, string][] = [
    [d.formats, d.formatsValue],
    [d.length, d.lengthValue(t.pages, t.chapters.length)],
    [d.extras, t.extras],
    [d.reading, d.readingValue(readingHours(t.pages))],
    [d.language, d.languageValue],
    [d.updated, t.updated],
    [d.delivery, d.deliveryValue],
    [d.price, d.priceValue],
  ];
  const faq = [...product.faq(t.chapters.length, t.extras), ...(t.faq ? [t.faq] : [])];

  return (
    <>
      <main id="content">
        <section aria-labelledby="title-name" className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)]">
          {/* Capa em leque (frente e verso) sobre o bloco do departamento. */}
          <div
            className={cn('on-color flex items-center justify-center px-6 py-10 md:py-14 lg:py-16', toneBg[dept.stage])}
          >
            <motion.div
              className="relative w-[58%] max-w-[22rem] md:w-[40%] lg:w-[62%]"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, ease: [0.2, 0, 0, 1] }}
            >
              <div aria-hidden className="absolute inset-0 translate-x-[14%] translate-y-[3%] rotate-[5deg]">
                <div className="size-full border-2 border-ink bg-bg">
                  <div className="h-[86%] w-full opacity-0" />
                  <div className="h-[14%] w-full bg-ink" />
                </div>
              </div>
              <Cover title={t} className="relative shadow-[8px_8px_0_rgb(16_16_20/0.2)]" />
            </motion.div>
          </div>

          <motion.div
            className="px-4 py-8 md:px-8 md:py-12 lg:py-14 lg:pr-12 lg:pl-14 xl:pr-[max(4.5rem,calc(50vw-42.75rem))]"
            variants={cascade}
            initial="hidden"
            animate="shown"
          >
            <motion.div variants={cascadeItem} className="text-primary">
              <Breadcrumb
                trail={[
                  { href: '/departments', label: common.breadcrumbRoot },
                  { href: `/departments/${dept.slug}`, label: dept.name },
                ]}
              />
            </motion.div>
            <motion.h1 variants={cascadeItem} id="title-name" className="mt-1 display text-display-m text-primary">
              {t.title}
            </motion.h1>
            <motion.p variants={cascadeItem} className="mt-5 max-w-[38rem] text-body-l">
              {t.promise}
            </motion.p>
            <motion.p variants={cascadeItem} className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="display text-price-l text-primary">{PRICE}</span>
              <span className="text-body-s font-normal text-ink-soft">{product.meta(t.pages, t.chapters.length)}</span>
            </motion.p>
            <motion.div variants={cascadeItem} className="mt-6 flex flex-col gap-3 sm:flex-row" id="title-cta">
              <AddButton title={t} label={product.addToCart} size="md" className="w-full sm:w-auto" />
              <ButtonLink href={`/samples/${t.slug}.pdf`} download variant="outline" arrow className="w-full sm:w-auto">
                {product.freeChapter}
              </ButtonLink>
            </motion.div>
            <motion.ul variants={cascadeItem} className="mt-6 flex flex-col gap-2 border-t-2 border-ink pt-5">
              {product.promises.map((p) => (
                <li key={p} className="flex items-center gap-2.5 text-body-s">
                  <Check className="size-4 text-success" />
                  {p}
                </li>
              ))}
            </motion.ul>
          </motion.div>
        </section>

        <section
          aria-labelledby="inside-title"
          className={cn(container, 'grid gap-10 py-14 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-14')}
        >
          <div>
            <Reveal as="h2" id="inside-title" className="display text-display-m text-primary">
              {product.inside}
            </Reveal>
            <Reveal i={1}>
              <ol className="mt-6 border-t-2 border-ink">
                {t.chapters.map((c) => (
                  <ContentRow key={c.n} chapter={c} />
                ))}
              </ol>
            </Reveal>
          </div>
          <Reveal i={2} className="on-color self-start bg-block-yellow p-5 md:p-7 lg:mt-[5.5rem]">
            <h2 className="text-h3 font-bold">{d.title}</h2>
            <dl className="mt-4">
              {rows.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-3 border-b-2 border-ink py-3">
                  <dt className="pt-0.5 label text-[0.75rem]">{k}</dt>
                  <dd className="text-body-s">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </section>

        <section aria-label={`${product.fit} / ${product.skip}`} className="grid md:grid-cols-2">
          {(
            [
              [product.fit, t.fit, 'on-color bg-block-pink'],
              [product.skip, t.skip, 'bg-surface'],
            ] as const
          ).map(([h, list, cls], i) => (
            <div key={h} className={cn('py-12 md:py-16', cls)}>
              <div
                className={cn(
                  container,
                  i === 0
                    ? 'md:mr-0 md:ml-auto md:max-w-[42.75rem] md:pr-12'
                    : 'md:mr-auto md:ml-0 md:max-w-[42.75rem] md:pl-12',
                )}
              >
                <h2 className="display text-h1">{h}</h2>
                <ul className="mt-5 flex flex-col gap-3">
                  {list.map((x) => (
                    <li key={x} className="flex gap-3 text-body-l">
                      <span aria-hidden className="mt-2 size-3.5 shrink-0 bg-ink" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </section>

        <section aria-labelledby="title-faq" className={cn(container, 'py-14 md:py-20')}>
          <Reveal as="h2" id="title-faq" className="display text-display-m text-primary">
            {product.faqTitle}
          </Reveal>
          <Reveal i={1} className="mt-8 max-w-[52rem]">
            <FaqList items={faq} />
          </Reveal>
        </section>

        {more.length > 0 && (
          <section aria-labelledby="more-title" className="bg-surface py-12 md:py-16">
            <div className={container}>
              <h2 id="more-title" className="display text-display-m text-primary">
                {product.more(dept.name)}
              </h2>
              {/* 390: carrossel com rolagem lateral; desktop: grade. */}
              <ul className="-mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
                {more.map((m) => (
                  <li key={m.slug} className="w-[78%] shrink-0 snap-start md:w-auto">
                    <ProductCard title={m} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>
      <TitleBar slug={t.slug} title={t.title} />
    </>
  );
}

// Barra fixa do produto no mobile: "$19 · título" + Add to cart → Adding… → View cart (n).
function TitleBar({ slug, title }: { slug: string; title: string }) {
  const { inCart, adding, add, count } = useAdd(slug);
  return (
    <StickyBuyBar watch={['#title-cta']}>
      <p className="min-w-0">
        <span className="block display text-h2 leading-none text-primary">{PRICE}</span>
        <span className="block truncate text-body-s">{title}</span>
      </p>
      {inCart ? (
        <ButtonLink href="/cart" variant="outline" size="sm">
          <Check />
          {stickyBar.title.view(count)}
        </ButtonLink>
      ) : (
        <AddButtonBar adding={adding} onAdd={add} />
      )}
    </StickyBuyBar>
  );
}

function AddButtonBar({ adding, onAdd }: { adding: boolean; onAdd: () => void }) {
  return (
    <Button variant="dark" size="sm" arrow loading={adding} onClick={onAdd}>
      {adding ? stickyBar.title.adding : stickyBar.title.cta}
    </Button>
  );
}
