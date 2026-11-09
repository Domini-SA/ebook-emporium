import { motion } from 'motion/react';
import { useEffect } from 'react';

import { rememberOwned } from '@/features/access/session';
import { Downloads } from '@/features/access/Downloads';
import { readOrder } from '@/features/checkout/api';
import { cart } from '@/shared/cart';
import { money } from '@/shared/catalog';
import { thanks } from '@/shared/content';
import { ButtonLink, Check, cn, container, Eyebrow, ShortPage } from '@/shared/design-system';
import { cascade, cascadeItem } from '@/shared/motion/tokens';
import { useLocation } from '@/shared/router';

const TIP_TONES = ['bg-surface', 'on-color bg-block-pink', 'on-color bg-block-black text-on-dark'];

/*
 * /thanks (06): bloco amarelo com nº do pedido, "It's yours." e "Open your library", os títulos comprados com
 * download direto e três dicas. Só afirma pagamento quando o provedor devolve a referência (?ref=); a liberação
 * real vem do webhook. Sem ref: "We couldn't find this order."
 */
export function ThanksPage() {
  const { search } = useLocation();
  const ref = search.get('ref');
  const saved = readOrder();
  const order = saved && (!ref || saved.id === ref) ? saved : null;
  const items = order?.items ?? [];

  // Pedido pago: o carrinho esvazia e os títulos vão para a biblioteca deste navegador (simulação).
  const paidItems = ref && order ? order.items.join(',') : '';
  useEffect(() => {
    if (!paidItems) return;
    cart.clear();
    rememberOwned(paidItems.split(','));
  }, [paidItems]);

  if (!ref) {
    return (
      <ShortPage>
        <div className="max-w-[44rem]">
          <ShortPage.Item>
            <Eyebrow>{thanks.none.eyebrow}</Eyebrow>
          </ShortPage.Item>
          <ShortPage.Item as="h1" className="mt-4 display text-display-m text-primary">
            {thanks.none.title}
          </ShortPage.Item>
          <ShortPage.Item as="p" className="mt-5 text-body-l">
            <span role="status">{thanks.none.body}</span>
          </ShortPage.Item>
          <ShortPage.Item className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/access" variant="dark" arrow>
              {thanks.cta}
            </ButtonLink>
            <ButtonLink href="/" variant="outline">
              {thanks.none.cta}
            </ButtonLink>
          </ShortPage.Item>
        </div>
      </ShortPage>
    );
  }

  return (
    <main id="content">
      <motion.section
        aria-labelledby="thanks-title"
        className="on-color bg-block-yellow py-12 md:py-16"
        variants={cascade}
        initial="hidden"
        animate="shown"
      >
        <div className={container}>
          <motion.p variants={cascadeItem} className="flex items-center gap-2 label">
            <Check className="size-4 text-success" />
            {thanks.eyebrow(ref, order ? money(order.total) : undefined)}
          </motion.p>
          <motion.h1 variants={cascadeItem} id="thanks-title" className="mt-4 display text-display-l text-primary">
            {thanks.title}
          </motion.h1>
          <motion.p variants={cascadeItem} className="mt-4 max-w-[40rem] text-body-l">
            <span role="status">{thanks.body(items.length)}</span>
          </motion.p>
          <motion.div variants={cascadeItem} className="mt-7">
            <ButtonLink href="/access" variant="dark" arrow className="w-full sm:w-auto">
              {thanks.cta}
            </ButtonLink>
          </motion.div>
        </div>
      </motion.section>

      {items.length > 0 && (
        <section aria-labelledby="yours-title" className={cn(container, 'pt-12 md:pt-16')}>
          <h2 id="yours-title" className="display text-display-m text-primary">
            {thanks.yours}
          </h2>
          <div className="mt-6">
            <Downloads slugs={items} />
          </div>
        </section>
      )}

      <section aria-label={thanks.tips.map((t) => t.title).join(' / ')} className={cn(container, 'py-12 md:py-16')}>
        <ul className="grid gap-4 md:grid-cols-3">
          {thanks.tips.map((tip, i) => (
            <li key={tip.title} className={cn('p-5 md:p-6', TIP_TONES[i])}>
              <h3 className="text-h4 font-bold">{tip.title}</h3>
              <p className="mt-2 text-body-s">{tip.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
