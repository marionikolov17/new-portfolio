import type { Variants } from 'framer-motion';

/** The single easing curve used across the site. */
export const ease: [number, number, number, number] = [0.25, 0.25, 0, 1];

export const duration = {
  fast: 0.2,
  base: 0.4,
  slow: 0.6,
} as const;

/** Fade in while moving up. Pass a delay (seconds) through `custom`. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay?: number) => ({
    opacity: 1,
    y: 0,
    // Only set `delay` when given — an explicit value would override the
    // stagger delay a parent `stagger()` variant assigns to its children.
    transition: { duration: duration.slow, ease, ...(delay ? { delay } : {}) },
  }),
};

/** Parent variant that reveals its children one after another. */
export function stagger(staggerChildren = 0.15, delayChildren = 0.1): Variants {
  return {
    hidden: {},
    visible: { transition: { staggerChildren, delayChildren } },
  };
}
