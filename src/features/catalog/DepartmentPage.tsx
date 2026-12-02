import { motion } from 'motion/react';
import { useId, useState } from 'react';

import { countIn, getDepartment, sortTitles, titlesIn, topicsIn, type Sort } from '@/shared/catalog';
import { common, department, PRICE } from '@/shared/content';
import { AisleMosaic, cn, container, toneBg, toneText } from '@/shared/design-system';
import { cascade, cascadeItem } from '@/shared/motion/tokens';

import { deptPhotos } from './deptPhotos';
import { Breadcrumb, TitleGrid } from './parts';

/*
 * Departamento (06): cabeçalho no bloco da cor do mosaico, filtros por assunto (chips com aria-pressed) e
 * ordenação, grade de cartões e "outros departamentos". Funciona com um único título, sem grade vazia (04).
 */
export function DepartmentPage({ slug }: { slug: string }) {
  const dept = getDepartment(slug)!;
  const photo = deptPhotos[slug];
  const topics = topicsIn(slug);
  const [topic, setTopic] = useState<string | null>(null);
  const [sort, setSort] = useState<Sort>('newest');
  const sortId = useId();
  const n = countIn(slug);
  const list = sortTitles(
    titlesIn(slug).filter((t) => !topic || t.topic === topic),
    sort,
  );

  const chip = (active: boolean) =>
    cn(
      'inline-flex min-h-11 items-center border-2 border-ink px-3 text-button-s font-bold transition-colors duration-(--motion-duration-fast)',
      active ? 'bg-ink text-on-dark' : 'bg-bg hover:bg-block-yellow',
    );

  return (
    <main id="content">
      <motion.header
        className={cn('on-color py-8 md:py-12', toneBg[dept.tile], toneText[dept.tile])}
        variants={cascade}
        initial="hidden"
        animate="shown"
      >
        <div
          className={cn(
            container,
            'grid gap-6 md:gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end lg:gap-10',
          )}
        >
          <div className="flex flex-col gap-6">
            <div>
              <motion.div variants={cascadeItem}>
                <Breadcrumb trail={[{ href: '/departments', label: common.breadcrumbRoot }, { label: dept.name }]} />
              </motion.div>
              <motion.h1 variants={cascadeItem} className="display text-display-l">
                {dept.name}
              </motion.h1>
              <motion.p variants={cascadeItem} className="mt-3 max-w-[44rem] text-body-m">
                {dept.blurb}
              </motion.p>
            </div>
            <motion.p
              variants={cascadeItem}
              className={cn(
                'flex shrink-0 items-baseline gap-3 self-start px-4 py-2 text-ink',
                dept.tile === 'yellow' ? 'bg-bg' : 'bg-block-yellow',
              )}
            >
              <span className="text-h4 font-bold">{department.badge(n)}</span>
              <span className="display text-h3 text-primary">
                {PRICE} {common.each}
              </span>
            </motion.p>
          </div>
          {photo && (
            <motion.img
              variants={cascadeItem}
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className={cn(
                'aspect-[16/9] w-full border-2 border-ink object-cover md:aspect-[5/2] lg:aspect-[4/3]',
                photo.position,
              )}
            />
          )}
        </div>
      </motion.header>

      <div className="border-b-2 border-ink">
        <div className={cn(container, 'flex flex-wrap items-center justify-between gap-4 py-5')}>
          {topics.length > 1 ? (
            <div role="group" aria-label={department.filterLabel} className="flex flex-wrap gap-2">
              <button
                type="button"
                aria-pressed={topic === null}
                onClick={() => setTopic(null)}
                className={chip(topic === null)}
              >
                {department.all}
              </button>
              {topics.map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={topic === t}
                  onClick={() => setTopic(t)}
                  className={chip(topic === t)}
                >
                  {t}
                </button>
              ))}
            </div>
          ) : (
            <span />
          )}
          <div className="flex items-center gap-2">
            <label htmlFor={sortId} className="text-button-s font-bold">
              {department.sortLabel}:
            </label>
            <select
              id={sortId}
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="min-h-11 border-2 border-ink bg-bg px-3 text-button-s font-bold"
            >
              {(Object.keys(department.sorts) as Sort[]).map((s) => (
                <option key={s} value={s}>
                  {department.sorts[s]}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <section aria-label={dept.name} className={cn(container, 'py-10 md:py-14')}>
        <TitleGrid list={list} resetKey={`${slug}:${topic ?? 'all'}:${sort}`} />
      </section>

      <section aria-labelledby="other-aisles" className="bg-surface py-12 md:py-16">
        <div className={container}>
          <h2 id="other-aisles" className="display text-display-m text-primary">
            {department.otherAisles}
          </h2>
          <AisleMosaic except={slug} variant="strip" className="mt-6 grid-cols-2 md:grid-cols-5" />
        </div>
      </section>
    </main>
  );
}
