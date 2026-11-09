import { motion, useReducedMotion } from 'motion/react';

import type { Title } from '@/shared/catalog';
import { duration, easing, FAN_ANGLES, FAN_STAGGER } from '@/shared/motion/tokens';

import { cn } from '../cn';
import { Cover } from './Cover';

/*
 * Leque de capas (05/06): ao carregar, as capas saem empilhadas e abrem em leque (720 ms, fan-out, 60 ms entre
 * elas). Uma vez só. Com "reduzir movimento" o leque já aparece aberto nos ângulos finais do 07.
 */
export function CoverFan({
  items,
  label,
  className,
  size = 46,
  spread = 15,
}: {
  items: Title[];
  label: string;
  className?: string;
  /** Largura de cada capa, em % do leque. */
  size?: number;
  /** Distância entre capas, em % da largura de uma capa. */
  spread?: number;
}) {
  const reduce = useReducedMotion();
  const angles = items.length === 5 ? FAN_ANGLES : items.map((_, i) => (i - (items.length - 1) / 2) * 7);
  return (
    <div role="img" aria-label={label} className={cn('relative', className)}>
      {items.map((t, i) => {
        const angle = angles[i] ?? 0;
        const offset = (i - (items.length - 1) / 2) * spread;
        return (
          <motion.div
            key={t.slug}
            className="absolute bottom-[6%] left-1/2 origin-[50%_115%] drop-shadow-[0_12px_18px_rgb(16_16_20/0.28)]"
            style={{ width: `${size}%`, marginLeft: `${-size / 2}%` }}
            initial={reduce ? false : { rotate: 0, x: '0%', y: '6%' }}
            animate={{ rotate: angle, x: `${offset}%`, y: `${Math.abs(angle) * 0.35}%` }}
            transition={{ duration: duration.fan, ease: easing.fanOut, delay: 0.15 + i * FAN_STAGGER }}
          >
            <Cover title={t} decorative />
          </motion.div>
        );
      })}
    </div>
  );
}
