import { motion } from 'motion/react';

import { notFound } from '@/shared/content';
import { AisleMosaic, ButtonLink, container } from '@/shared/design-system';
import { cascade, cascadeItem } from '@/shared/motion/tokens';

// 404 (06): "This aisle is empty." e os seis departamentos logo abaixo, para voltar à loja em um clique.
export function NotFoundPage() {
  return (
    <main id="content">
      <motion.section
        className={`${container} pt-10 pb-12 md:pt-16 md:pb-16`}
        variants={cascade}
        initial="hidden"
        animate="shown"
      >
        <motion.p variants={cascadeItem} className="label">
          {notFound.eyebrow}
        </motion.p>
        <motion.h1 variants={cascadeItem} className="mt-4 display text-display-xl text-primary">
          {notFound.title.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </motion.h1>
        <motion.p variants={cascadeItem} className="mt-5 text-body-l">
          {notFound.body}
        </motion.p>
        <motion.div variants={cascadeItem} className="mt-7 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/departments" variant="dark" arrow>
            {notFound.departments}
          </ButtonLink>
          <ButtonLink href="/search" variant="outline" arrow>
            {notFound.search}
          </ButtonLink>
        </motion.div>
      </motion.section>
      <AisleMosaic variant="strip" className="grid-cols-2 md:grid-cols-3 lg:grid-cols-6" tileClassName="md:min-h-36" />
    </main>
  );
}
