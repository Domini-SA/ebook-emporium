import { common } from '@/shared/content';
import { countIn, liveDepartments, type Department, type Tone } from '@/shared/catalog';
import { Link } from '@/shared/router';

import { cn } from '../cn';
import { Arrow } from './Button';

/*
 * Aisle Tile — assinatura (07): bloco de departamento do mosaico, é a navegação da loja.
 * Hover troca o bloco para preto (ou amarelo, se já é preto) sem mover. Foco: anel preto de 3 px.
 * Nome sempre escrito: o departamento nunca depende só da cor.
 */
const tones: Record<Tone, string> = {
  blue: 'bg-block-blue text-on-dark hover:bg-block-black',
  black: 'bg-block-black text-on-dark hover:bg-block-yellow hover:text-ink',
  yellow: 'bg-block-yellow text-ink hover:bg-block-black hover:text-on-dark',
  red: 'bg-block-red text-ink hover:bg-block-black hover:text-on-dark',
  pink: 'bg-block-pink text-ink hover:bg-block-black hover:text-on-dark',
};

export const toneBg: Record<Tone, string> = {
  blue: 'bg-block-blue',
  black: 'bg-block-black',
  yellow: 'bg-block-yellow',
  red: 'bg-block-red',
  pink: 'bg-block-pink',
};

/** Texto sobre o bloco: branco só no azul e no preto (no vermelho, texto pequeno vai em preto — 07). */
export const toneText: Record<Tone, string> = {
  blue: 'text-on-dark',
  black: 'text-on-dark',
  yellow: 'text-ink',
  red: 'text-ink',
  pink: 'text-ink',
};

export function AisleTile({
  dept,
  variant = 'block',
  className,
}: {
  dept: Department;
  /** block: placa grande do mosaico (Aisle/Sign). strip: faixa de "outros departamentos". */
  variant?: 'block' | 'strip';
  className?: string;
}) {
  const n = countIn(dept.slug);
  return (
    <Link
      href={`/departments/${dept.slug}`}
      aria-label={common.aisleA11y(dept.name, n)}
      className={cn(
        'on-color group relative flex flex-col justify-between p-4 transition-colors duration-(--motion-duration-fast) focus-visible:z-10 md:p-5',
        tones[dept.tile],
        variant === 'block' ? 'min-h-24 md:min-h-[9.5rem] lg:min-h-48' : 'min-h-24 md:min-h-32',
        className,
      )}
    >
      <span aria-hidden className="flex items-start justify-between gap-3">
        <span className="label text-[0.75rem]">{common.titles(n)}</span>
        <Arrow className="size-6" />
      </span>
      <span
        aria-hidden
        className={cn(
          'mt-6 block',
          variant === 'block' ? 'aisle text-aisle' : 'text-[1.375rem] leading-tight font-bold md:text-h4',
        )}
      >
        {dept.name}
      </span>
    </Link>
  );
}

/** Mosaico dos departamentos publicados. `except` tira o departamento atual ("Other aisles"). */
export function AisleMosaic({
  except,
  variant = 'block',
  className,
  tileClassName,
}: {
  except?: string;
  variant?: 'block' | 'strip';
  className?: string;
  tileClassName?: string;
}) {
  const list = liveDepartments().filter((d) => d.slug !== except);
  return (
    <ul className={cn('grid', className)}>
      {list.map((d) => (
        <li key={d.slug} className="flex">
          <AisleTile dept={d} variant={variant} className={cn('w-full', tileClassName)} />
        </li>
      ))}
    </ul>
  );
}
