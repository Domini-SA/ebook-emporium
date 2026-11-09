import { AnimatePresence, motion } from 'motion/react';
import { useId, useState } from 'react';

import { duration, easing } from '@/shared/motion/tokens';

import { cn } from '../cn';

// FAQ item (07): linha inteira clicável, hover amarelo, aberto em rosa com "−". Abrir não empurra a página
// com animação quando "reduzir movimento" está ligado (o MotionConfig zera a transição).
export function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <div
      className={cn(
        'border-b-2 border-ink transition-colors duration-(--motion-duration-fast)',
        open && 'bg-block-pink',
      )}
    >
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className={cn(
            'flex min-h-16 w-full items-center justify-between gap-6 px-4 py-4 text-left text-h4 font-bold transition-colors duration-(--motion-duration-fast) md:px-6',
            !open && 'hover:bg-block-yellow',
          )}
        >
          {q}
          <span aria-hidden className="relative size-4 shrink-0">
            <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-ink" />
            <motion.span
              className="absolute inset-y-0 left-[calc(50%-1px)] w-0.5 bg-ink"
              initial={false}
              animate={{ scaleY: open ? 0 : 1 }}
              transition={{ duration: duration.base, ease: easing.standard }}
            />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-a`}
            role="region"
            aria-labelledby={`${id}-q`}
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: duration.base, ease: easing.standard }}
          >
            <p className="max-w-[52rem] px-4 pb-5 text-body-m md:px-6">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Lista de FAQ com o primeiro item aberto (06). Vários podem ficar abertos. */
export function FaqList({ items, className }: { items: { q: string; a: string }[]; className?: string }) {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  return (
    <div className={cn('border-t-2 border-ink', className)}>
      {items.map((it, i) => (
        <FaqItem
          key={it.q}
          q={it.q}
          a={it.a}
          open={open.has(i)}
          onToggle={() =>
            setOpen((s) => {
              const next = new Set(s);
              if (next.has(i)) next.delete(i);
              else next.add(i);
              return next;
            })
          }
        />
      ))}
    </div>
  );
}
