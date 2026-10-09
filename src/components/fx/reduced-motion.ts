'use client'

import { useSyncExternalStore } from 'react'

/** The media query the export's inline script also keys off. */
export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

const subscribe = (onChange: () => void) => {
  const mq = window.matchMedia(REDUCED_MOTION)
  mq.addEventListener('change', onChange)
  return () => mq.removeEventListener('change', onChange)
}
const getSnapshot = () => !window.matchMedia(REDUCED_MOTION).matches
const getServerSnapshot = () => false

/**
 * True when motion is allowed — i.e. the user has NOT asked for reduced
 * motion. The server snapshot is false so a prerender never animates, which
 * matches the export's inline script (client-only, bails under reduced
 * motion). Consumers skip their GSAP/scroll setup when this is false and
 * jump elements straight to their settled state.
 */
export function useMotionAllowed(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
