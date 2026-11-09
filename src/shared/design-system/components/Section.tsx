import type { ReactNode } from 'react';

import { cn } from '../cn';

// 07: 1440 margem 72 · 1024 margem 48 · 768 margem 32 · 390 margem 16. A partir de 1440 o conteúdo trava em 1296.
export const container = 'mx-auto w-full max-w-[90rem] px-4 md:px-8 lg:px-12 xl:px-[4.5rem]';

export function Section({
  id,
  className,
  labelledBy,
  children,
  inner,
}: {
  id?: string;
  className?: string;
  labelledBy?: string;
  children: ReactNode;
  inner?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn('py-16 md:py-24', className)}>
      <div className={cn(container, inner)}>{children}</div>
    </section>
  );
}
