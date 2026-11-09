import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import type { Title } from '@/shared/catalog';
import { common, department } from '@/shared/content';
import { Button, cn, ProductCard } from '@/shared/design-system';
import { gridItem } from '@/shared/motion/tokens';
import { useIsMobile } from '@/shared/motion/useMediaQuery';
import { Link } from '@/shared/router';

export function Breadcrumb({ trail, className }: { trail: { href?: string; label: string }[]; className?: string }) {
  return (
    <nav aria-label={common.breadcrumb} className={className}>
      <ol className="flex flex-wrap items-center gap-x-2 label">
        {trail.map((c, i) => (
          <li key={c.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden>/</span>}
            {c.href ? (
              <Link href={c.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="inline-flex min-h-11 items-center">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/*
 * Grade de cartões com "Show N more titles" (06): 8 no desktop, 4 no celular. Carregar mais leva o foco ao
 * primeiro cartão novo. A contagem "Showing X of Y" é anunciada quando muda (filtros).
 */
export function TitleGrid({ list, resetKey }: { list: Title[]; resetKey: string }) {
  const mobile = useIsMobile();
  const page = mobile ? 4 : 8;
  // Guarda para qual combinação de filtros a grade foi expandida: trocar o filtro volta à primeira página.
  const [expandedFor, setExpandedFor] = useState<string | null>(null);
  const expanded = expandedFor === resetKey;
  const firstNew = useRef<HTMLAnchorElement>(null);
  const focusNew = useRef(false);
  const shown = expanded ? list : list.slice(0, page);
  const rest = list.length - shown.length;

  // Depois do "Show more", o foco vai para o primeiro cartão novo.
  useEffect(() => {
    if (!focusNew.current) return;
    firstNew.current?.focus();
    focusNew.current = false;
  });

  return (
    <>
      <p role="status" className="text-body-s font-normal text-ink-soft">
        {department.showing(shown.length, list.length)}
      </p>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-5">
        <AnimatePresence initial={false}>
          {shown.map((t, i) => (
            <motion.li
              key={t.slug}
              layout="position"
              variants={gridItem}
              initial="hidden"
              animate="shown"
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
            >
              <ProductCard title={t} linkRef={expanded && i === page ? firstNew : undefined} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {rest > 0 && (
        <Button
          variant="outline"
          arrow
          className={cn('mt-6 w-full sm:w-auto')}
          onClick={() => {
            setExpandedFor(resetKey);
            focusNew.current = true;
          }}
        >
          {department.more(rest)}
        </Button>
      )}
    </>
  );
}
