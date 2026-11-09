import type { Transition, Variants } from 'motion/react';

// Valores do 07 em segundos. Só opacidade e transform.
export const duration = {
  instant: 0,
  fast: 0.12,
  base: 0.24,
  slow: 0.48,
  fan: 0.72, // o leque de capas abrindo
} as const;

export const easing = {
  standard: [0.2, 0, 0, 1],
  fanOut: [0.16, 1, 0.3, 1],
  exit: [0.4, 0, 1, 1],
  linear: 'linear',
} as const satisfies Record<string, Transition['ease']>;

/** Ângulos finais do leque (07, acessibilidade): −12°, −6°, 0°, 6°, 12°. */
export const FAN_ANGLES = [-12, -6, 0, 6, 12] as const;
/** Atraso entre capas do leque. */
export const FAN_STAGGER = 0.06;

// Entrada de seção: desliza 24 px + opacidade em 480 ms, uma vez.
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  shown: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: duration.slow, ease: easing.standard, delay: i * 0.06 },
  }),
};

export const pageVariants: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: duration.base, ease: easing.standard } },
  exit: { opacity: 0, transition: { duration: duration.fast, ease: easing.exit } },
};

export const cascade: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
};
export const cascadeItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  shown: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: easing.standard } },
};

// Grade de cartões: cada cartão entra com 24 px, escalonado.
export const gridList: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.05 } },
};
export const gridItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  shown: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: easing.standard } },
};
