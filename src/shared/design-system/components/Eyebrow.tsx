import type { ReactNode } from 'react';

import { cn } from '../cn';

// Label/Default (07): Barlow Condensed Bold 14, caixa alta.
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('label', className)}>{children}</p>;
}
