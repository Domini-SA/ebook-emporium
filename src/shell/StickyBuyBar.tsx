import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState, type ReactNode } from 'react';

import { duration, easing } from '@/shared/motion/tokens';

/*
 * Barra fixa do mobile (07): 72 px + área segura. Aparece quando o CTA principal sai da tela e some quando
 * o rodapé entra (não cobre o rodapé). `watch` = seletores que, visíveis, escondem a barra.
 */
export function StickyBuyBar({ watch, children }: { watch: string[]; children: ReactNode }) {
  const [show, setShow] = useState(false);
  const reduce = useReducedMotion();
  const key = watch.join(',');

  useEffect(() => {
    const visible = new Map<Element, boolean>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => visible.set(e.target, e.isIntersecting));
      setShow(![...visible.values()].some(Boolean));
    });
    [...key.split(','), 'footer'].forEach((sel) =>
      document.querySelectorAll(sel).forEach((el) => {
        visible.set(el, true);
        io.observe(el);
      }),
    );
    return () => io.disconnect();
  }, [key]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="on-color fixed inset-x-0 bottom-0 z-40 border-t-2 border-ink bg-block-yellow md:hidden"
          initial={reduce ? false : { y: '100%' }}
          animate={{ y: 0 }}
          exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { y: '100%' }}
          transition={{ duration: duration.base, ease: easing.standard }}
        >
          <div className="flex min-h-[4.5rem] items-center justify-between gap-4 px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
