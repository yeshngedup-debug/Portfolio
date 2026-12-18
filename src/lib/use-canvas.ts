'use client'

import { useEffect, useRef, useSyncExternalStore } from 'react'

const EVENT = 'motionchange'
const QUERY = '(prefers-reduced-motion: reduce)'

function subscribe(onChange: () => void) {
  const query = window.matchMedia(QUERY)
  query.addEventListener('change', onChange)
  window.addEventListener(EVENT, onChange)
  return () => {
    query.removeEventListener('change', onChange)
    window.removeEventListener(EVENT, onChange)
  }
}

// The visitor's own choice, kept until the page is reloaded. Null follows the system setting.
let paused: boolean | null = null

/** True when motion is off: paused with the site's own button, or by the system setting. */
function isCalm() {
  return paused ?? window.matchMedia(QUERY).matches
}

export function useCalm() {
  return useSyncExternalStore(subscribe, isCalm, () => false)
}

export function setMotion(on: boolean) {
  paused = !on
  window.dispatchEvent(new Event(EVENT))
}

export type Frame = { w: number; h: number; t: number; dt: number; font: string }
type Draw = (ctx: CanvasRenderingContext2D, frame: Frame) => void

/** The moment a drawing starts from, and the one shown if motion is off from the start. */
const STILL = 4

/**
 * Runs `draw` on a canvas sized to its box. It stops while the canvas is off
 * screen or the tab is hidden, and paints a single still frame when motion is off.
 */
export function useCanvas(draw: Draw, fps = 60) {
  const ref = useRef<HTMLCanvasElement>(null)
  const latest = useRef(draw)
  const repaint = useRef<(() => void) | null>(null)
  // drawings remember when things happened, so their clock must not restart after a pause
  const time = useRef(STILL)
  const calm = useCalm()

  useEffect(() => {
    latest.current = draw
    repaint.current?.()
  }, [draw])

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const frame: Frame = { w: 0, h: 0, t: time.current, dt: 0, font: 'monospace' }
    let raf = 0
    let last = 0
    let onScreen = true

    const paint = () => {
      if (!frame.w || !frame.h) return
      ctx.clearRect(0, 0, frame.w, frame.h)
      latest.current(ctx, frame)
    }
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      const elapsed = now - last
      if (elapsed < 1000 / fps - 2) return
      last = now
      frame.dt = Math.min(elapsed, 100) / 1000
      time.current = frame.t += frame.dt
      paint()
    }
    const sync = () => {
      cancelAnimationFrame(raf)
      if (calm || !onScreen || document.hidden) return
      last = performance.now()
      raf = requestAnimationFrame(loop)
    }

    const resize = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      frame.w = canvas.clientWidth
      frame.h = canvas.clientHeight
      frame.font = getComputedStyle(canvas).fontFamily
      canvas.width = Math.round(frame.w * dpr)
      canvas.height = Math.round(frame.h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      paint()
    })
    const visibility = new IntersectionObserver((entries) => {
      onScreen = entries.at(-1)?.isIntersecting ?? true
      sync()
    })

    repaint.current = calm ? paint : null
    resize.observe(canvas)
    visibility.observe(canvas)
    document.addEventListener('visibilitychange', sync)
    // a still frame drawn before the fonts arrive has to be drawn again
    document.fonts.addEventListener('loadingdone', paint)
    sync()
    return () => {
      cancelAnimationFrame(raf)
      repaint.current = null
      resize.disconnect()
      visibility.disconnect()
      document.removeEventListener('visibilitychange', sync)
      document.fonts.removeEventListener('loadingdone', paint)
    }
  }, [calm, fps])

  return ref
}
