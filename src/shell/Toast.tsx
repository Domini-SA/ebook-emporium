import { AnimatePresence, motion } from 'motion/react';

import { useCart } from '@/shared/cart';
import { toast as copy } from '@/shared/content';
import { Arrow, Check, cn, container } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';
import { Link } from '@/shared/router';
import { toast, useToast } from '@/shared/toast';

// "Added. View cart (n)" logo abaixo da nav: confirma sem tirar a pessoa da página. Some em 5 s.
export function Toast() {
  const current = useToast();
  const items = useCart();
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 top-[calc(4rem+10px)] z-[45] md:top-[calc(5rem+12px)]"
    >
      <AnimatePresence>
        {current && (
          <motion.div
            key={current.id}
            className={cn(container, 'flex justify-end')}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: duration.fast, ease: easing.exit } }}
            transition={{ duration: duration.base, ease: easing.standard }}
          >
            <div className="on-color pointer-events-auto flex w-full items-center justify-between gap-4 border-2 border-ink bg-block-yellow py-2 pr-2 pl-4 sm:w-auto">
              <p className="flex items-center gap-2 text-body-l font-bold">
                <Check />
                {current.title}
              </p>
              <Link
                href="/cart"
                onClick={toast.hide}
                className="inline-flex min-h-11 items-center gap-2 bg-ink px-4 text-button-s font-bold text-on-dark hover:bg-ink-hover"
              >
                {copy.view(items.length)}
                <Arrow />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
