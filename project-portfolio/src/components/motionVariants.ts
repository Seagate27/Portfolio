import type { Variants, Transition } from 'motion/react'

export const ease: Transition['ease'] = [0.22, 1, 0.36, 1]

/** Container that staggers its children on mount / in-view. */
export const stagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
}

/** A single element rising into place. */
export const riseItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease },
  },
}

/** Softer fade (for meta / labels). */
export const fadeItem: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.7, ease } },
}

/** SVG connector line that draws itself in. */
export const drawLine: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 1.1, ease, delay: 0.35 },
  },
}

/** Standard viewport config for scroll-triggered reveals. */
export const inView = { once: true, amount: 0.25 } as const
