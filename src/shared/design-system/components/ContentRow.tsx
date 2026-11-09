import type { Chapter } from '@/shared/catalog';
import { product } from '@/shared/content';

import { cn } from '../cn';

// Content row (07): capítulo do ebook com número, título, o que você sai sabendo e páginas. Hover rosa.
export function ContentRow({ chapter, className }: { chapter: Chapter; className?: string }) {
  return (
    <li
      className={cn(
        'grid grid-cols-[3rem_minmax(0,1fr)_auto] gap-x-3 border-b-2 border-ink px-2 py-5 transition-colors duration-(--motion-duration-fast) hover:bg-block-pink md:grid-cols-[4.5rem_minmax(0,1fr)_auto] md:px-4',
        className,
      )}
    >
      <span aria-hidden className="display text-h2 leading-none text-primary tabular-nums">
        {String(chapter.n).padStart(2, '0')}
      </span>
      <div>
        <h3 className="text-h4 font-bold">
          <span className="sr-only">{product.chapterSr(chapter.n)}</span>
          {chapter.title}
        </h3>
        <p className="mt-1 text-body-s font-normal text-ink-soft">{chapter.summary}</p>
      </div>
      <span className="pt-1 label text-[0.75rem] whitespace-nowrap">{product.pp(chapter.pages)}</span>
    </li>
  );
}
