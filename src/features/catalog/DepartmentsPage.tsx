import { motion } from 'motion/react';
import { useState } from 'react';

import { liveDepartments, sortTitles, titles } from '@/shared/catalog';
import { departmentsPage } from '@/shared/content';
import { AisleMosaic, cn, container } from '@/shared/design-system';
import { cascade, cascadeItem } from '@/shared/motion/tokens';

import { TitleGrid } from './parts';

// /departments: o índice de corredores (mosaico) e todos os títulos, com filtro por departamento.
export function DepartmentsPage() {
  const [dept, setDept] = useState<string | null>(null);
  const list = sortTitles(
    titles.filter((t) => !dept || t.dept === dept),
    'az',
  );
  const chip = (active: boolean) =>
    cn(
      'inline-flex min-h-11 items-center border-2 border-ink px-3 text-button-s font-bold transition-colors duration-(--motion-duration-fast)',
      active ? 'bg-ink text-on-dark' : 'bg-bg hover:bg-block-yellow',
    );

  return (
    <main id="content">
      <motion.section
        className={cn(container, 'pt-8 pb-12 md:pt-12 md:pb-16')}
        variants={cascade}
        initial="hidden"
        animate="shown"
      >
        <motion.p variants={cascadeItem} className="label">
          {departmentsPage.eyebrow}
        </motion.p>
        <motion.h1 variants={cascadeItem} className="mt-3 display text-display-l text-primary">
          {departmentsPage.title}
        </motion.h1>
        <motion.p variants={cascadeItem} className="mt-4 max-w-[40rem] text-body-l">
          {departmentsPage.body}
        </motion.p>
        <motion.div variants={cascadeItem} className="mt-8">
          <AisleMosaic className="grid-cols-2 md:grid-cols-3" />
        </motion.div>
      </motion.section>

      <section aria-labelledby="all-titles" className="border-t-2 border-ink">
        <div className={cn(container, 'py-12 md:py-16')}>
          <h2 id="all-titles" className="display text-display-m text-primary">
            {departmentsPage.allTitle}
          </h2>
          <div role="group" aria-label={departmentsPage.filterLabel} className="mt-6 mb-6 flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={dept === null}
              onClick={() => setDept(null)}
              className={chip(dept === null)}
            >
              {departmentsPage.all}
            </button>
            {liveDepartments().map((d) => (
              <button
                key={d.slug}
                type="button"
                aria-pressed={dept === d.slug}
                onClick={() => setDept(d.slug)}
                className={chip(dept === d.slug)}
              >
                {d.name}
              </button>
            ))}
          </div>
          <TitleGrid list={list} resetKey={dept ?? 'all'} />
        </div>
      </section>
    </main>
  );
}
