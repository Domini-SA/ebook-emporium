import type { ReactNode } from 'react';

import { common } from '@/shared/content';
import { deptOf, type CoverStyle, type Title } from '@/shared/catalog';

import { cn } from '../cn';

/*
 * Book Cover — assinatura (07): capa vetorial por departamento = cor do bloco + forma geométrica + rótulo.
 * Proporção 5:7. O texto é HTML e escala com a largura da capa (container query), então funciona do
 * cartão do carrinho (48 px) ao herói.
 */
const styles: Record<CoverStyle, { bg: string; text: string; base: string; shapes: ReactNode }> = {
  money: {
    bg: 'fill-block-yellow',
    text: 'text-ink',
    base: 'fill-block-black',
    shapes: <circle cx="150" cy="226" r="84" className="fill-block-blue" />,
  },
  kitchen: {
    bg: 'fill-bg',
    text: 'text-ink',
    base: 'fill-block-black',
    shapes: (
      <g className="fill-block-red">
        <rect x="0" y="134" width="200" height="18" />
        <rect x="0" y="168" width="200" height="18" />
        <rect x="0" y="202" width="200" height="18" />
      </g>
    ),
  },
  home: {
    bg: 'fill-block-red',
    text: 'text-ink',
    base: 'fill-block-black',
    shapes: (
      <>
        <circle cx="52" cy="236" r="64" className="fill-block-pink" />
        <path d="M118 238 150 182l32 56Z" className="fill-block-yellow" />
      </>
    ),
  },
  work: {
    bg: 'fill-block-blue',
    text: 'text-on-dark',
    base: 'fill-block-black',
    shapes: <path d="M42 246 100 140l58 106Z" className="fill-block-yellow" />,
  },
  travel: {
    bg: 'fill-block-pink',
    text: 'text-ink',
    base: 'fill-block-black',
    shapes: (
      <>
        <rect x="12" y="176" width="54" height="54" className="fill-block-blue" />
        <circle cx="150" cy="196" r="50" className="fill-block-yellow" />
      </>
    ),
  },
  hobbies: {
    bg: 'fill-block-black',
    text: 'text-on-dark',
    base: 'fill-block-pink',
    shapes: (
      <>
        <circle cx="62" cy="206" r="56" className="fill-block-yellow" />
        <circle cx="160" cy="222" r="50" className="fill-block-blue" />
      </>
    ),
  },
};

export function Cover({
  title,
  className,
  decorative = false,
}: {
  title: Title;
  className?: string;
  /** true quando o nome do título já está ao lado (cartão, carrinho): a capa não repete o texto para leitor de tela. */
  decorative?: boolean;
}) {
  const dept = deptOf(title);
  const s = styles[dept.cover];
  return (
    <div
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : common.coverAlt(title.title, dept.name)}
      className={cn('@container relative aspect-[5/7] overflow-hidden border-2 border-ink', className)}
    >
      <svg viewBox="0 0 200 280" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
        <rect width="200" height="280" className={s.bg} />
        {s.shapes}
        <rect y="254" width="200" height="26" className={s.base} />
      </svg>
      <div aria-hidden className={cn('relative px-[8cqw] pt-[7cqw]', s.text)}>
        <p className="font-sans text-[length:max(5px,5.2cqw)] leading-none font-bold tracking-[0.1em] uppercase">
          {dept.name}
        </p>
        <p className="mt-[3.5cqw] font-display text-[length:max(7px,12.5cqw)] leading-[0.95] font-black tracking-[-0.01em] italic">
          {title.title}
        </p>
      </div>
    </div>
  );
}
