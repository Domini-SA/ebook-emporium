import { motion, useReducedMotion } from 'motion/react';
import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react';

import { Link } from '@/shared/router';

import { cn } from '../cn';

export type Variant = 'primary' | 'dark' | 'outline' | 'yellow' | 'pink';
type Size = 'md' | 'sm';

// 07: altura 56 (alvo ≥ 44), raio 0. Hover troca o bloco de cor sem mover. Desabilitado em cinza com texto legível.
const base =
  'inline-flex items-center justify-center gap-2.5 text-center font-sans font-bold whitespace-nowrap select-none transition-[background-color,color,border-color] duration-(--motion-duration-fast) ease-(--motion-ease-standard) disabled:pointer-events-none disabled:border-disabled disabled:bg-disabled disabled:text-disabled-ink aria-disabled:pointer-events-none';

const sizes: Record<Size, string> = {
  md: 'min-h-14 px-6 text-button',
  sm: 'min-h-11 px-5 text-button-s',
};

export const buttonVariants: Record<Variant, string> = {
  primary:
    'border-2 border-primary bg-primary text-on-dark hover:border-primary-hover hover:bg-primary-hover active:bg-primary-pressed',
  dark: 'on-color border-2 border-ink bg-ink text-on-dark hover:border-ink-hover hover:bg-ink-hover active:bg-ink',
  outline: 'border-2 border-ink bg-bg text-ink hover:bg-block-yellow active:bg-block-pink',
  yellow: 'on-color border-2 border-ink bg-block-yellow text-ink hover:bg-bg active:bg-block-pink',
  pink: 'on-color border-2 border-ink bg-block-pink text-ink hover:bg-bg active:bg-block-yellow',
};

export function Arrow({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={cn('size-5 shrink-0', className)} fill="none" stroke="currentColor">
      <path d="M3 10h13M11 5l5 5-5 5" strokeWidth="2.25" />
    </svg>
  );
}

export function Check({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={cn('size-5 shrink-0', className)} fill="none" stroke="currentColor">
      <path d="m4 10.5 4 4 8-9" strokeWidth="2.25" />
    </svg>
  );
}

/** Carregando: gira; com "reduzir movimento" vira três pontos fixos (07). */
export function Spinner({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) {
    return (
      <span aria-hidden className={cn('inline-flex shrink-0 gap-1', className)}>
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-1.5 rounded-full bg-current" />
        ))}
      </span>
    );
  }
  return (
    <motion.span
      aria-hidden
      className={cn(
        'inline-block size-4 shrink-0 rounded-full border-2 border-current border-t-transparent',
        className,
      )}
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
    />
  );
}

type Common = { variant?: Variant; size?: Size; arrow?: boolean; className?: string; children: ReactNode };

export function Button({
  variant = 'primary',
  size = 'md',
  arrow = false,
  loading = false,
  className,
  children,
  ...rest
}: Common & { loading?: boolean; ref?: Ref<HTMLButtonElement> } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      className={cn(base, sizes[size], buttonVariants[variant], loading && 'cursor-progress', className)}
      {...rest}
    >
      {loading && <Spinner />}
      {children}
      {arrow && !loading && <Arrow />}
    </button>
  );
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  arrow = false,
  className,
  href,
  children,
  ...rest
}: Common & {
  href: string;
  id?: string;
  target?: string;
  rel?: string;
  download?: boolean | string;
  'aria-label'?: string;
  onClick?: () => void;
}) {
  return (
    <Link href={href} className={cn(base, sizes[size], buttonVariants[variant], className)} {...rest}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}
