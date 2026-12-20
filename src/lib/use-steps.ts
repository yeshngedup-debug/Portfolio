'use client'

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type RefObject } from 'react'
import { useCalm } from './use-canvas'

/** True while a media query matches. False on the server. */
export function useMedia(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const media = window.matchMedia(query)
      media.addEventListener('change', onChange)
      return () => media.removeEventListener('change', onChange)
    },
    [query],
  )
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  )
}

const NARROW = '(max-width: 760px)'
const TALL = '(min-height: 640px)'
const BAR = 60 // --bar in globals.css
const UNDER = 400 // on a phone, a little below the drawing that stays on top

const GLIDE = 10 // how quickly a picture catches up with the scrolling; lower is softer

/**
 * Tells how far scrolling has walked into a section, in steps: 0 when it starts to hold still, 1.5 in
 * the middle of the second step, below 0 on the way there. It glides after the scrolling, so one
 * notch of a mouse wheel does not show as a jump, and it rests when nothing scrolls. The steps are the
 * `marks`, one under the other and equally high, and they are counted as they pass the `line`.
 */
export function useGlide(root: RefObject<HTMLElement | null>, on: boolean, show: (at: number) => void, marks = '.step-mark', line = BAR) {
  const latest = useRef(show)
  useEffect(() => {
    latest.current = show
  })

  useEffect(() => {
    const mark = root.current?.querySelector(marks)
    if (!on || !mark) return
    let now: number | null = null
    let frame = 0
    let before = 0
    const read = () => {
      const { top, height } = mark.getBoundingClientRect()
      return Math.max(-1, Math.min(root.current!.querySelectorAll(marks).length, (line - top) / height))
    }
    const tick = (time: number) => {
      frame = 0
      if (!root.current) return // the page was left on the way
      const goal = read()
      const passed = Math.min((time - before) / 1000, 0.05)
      before = time
      now = now === null || Math.abs(goal - now) < 0.0005 ? goal : now + (goal - now) * (1 - Math.exp(-GLIDE * passed))
      latest.current(now)
      frame = now === goal ? 0 : requestAnimationFrame(tick)
    }
    const wake = () => {
      if (frame) return
      before = performance.now()
      frame = requestAnimationFrame(tick)
    }
    wake()
    window.addEventListener('scroll', wake, { passive: true })
    window.addEventListener('resize', wake)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', wake)
      window.removeEventListener('resize', wake)
    }
  }, [root, on, marks, line])
}

const HOLD = 0.15 // how long a step stays before and after its middle; the rest is the way to the next
export const clamp = (value: number) => Math.max(0, Math.min(1, value))

/** Where the pictures are: 1 while the second is in place, 1.5 halfway to the third. */
export function settle(at: number, last: number) {
  const middle = Math.max(0, Math.min(last, at - 0.5))
  const step = Math.floor(middle)
  return step + clamp((middle - step - HOLD) / (1 - HOLD * 2))
}

/** The words of a step make room for the next ones, and the line beside them fills up. */
export function showWords(steps: Iterable<HTMLElement>, at: number, place: number) {
  let i = 0
  for (const step of steps) {
    const near = clamp(1 - Math.abs(i - place))
    const words = step.querySelector<HTMLElement>('.step-more')!
    step.style.setProperty('--fill', clamp(at - i).toFixed(4))
    words.style.gridTemplateRows = `${near.toFixed(4)}fr`
    words.style.opacity = clamp(near * 1.7 - 0.5).toFixed(3)
    words.style.visibility = near > 0.3 ? 'visible' : 'hidden'
    i++
  }
}

type Options = {
  /** On a phone nothing is pinned. These elements, one for each step, take turns as they scroll past. */
  phone?: string
}

/**
 * Lets scrolling walk through the steps of a section. On a wide screen the section holds still while
 * `.step-mark` elements behind it pass the top bar, one for each step. Scrolling itself is never taken
 * over. Whoever draws the step with `useGlide` calls `show` when it is reached. With motion off nothing is pinned, and steps change only when they are picked.
 */
export function useSteps({ phone }: Options = {}) {
  const root = useRef<HTMLDivElement>(null)
  const [{ step, back }, setState] = useState({ step: 0, back: false })
  const calm = useCalm()
  const narrow = useMedia(NARROW)
  const tall = useMedia(TALL)
  const pinned = !narrow && tall && !calm
  const marks = pinned ? '.step-mark' : narrow ? phone : undefined
  const watched = pinned ? undefined : marks // while it holds still, the picture says which step it has reached
  const going = useRef(false) // on the way to a step that was picked, the ones between stay out of it

  const show = useCallback((next: number) => setState((now) => (now.step === next ? now : { step: next, back: next < now.step })), [])

  useEffect(() => {
    if (!watched || !root.current) return
    const elements = [...root.current.querySelectorAll(watched)]
    let observer: IntersectionObserver
    const watch = () => {
      observer?.disconnect()
      // the window shrunk to a line; whatever crosses it is the step
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries.filter((one) => one.isIntersecting).at(-1)
          if (entry && !going.current) show(elements.indexOf(entry.target))
        },
        { rootMargin: `-${UNDER}px 0px -${Math.max(0, window.innerHeight - UNDER - 2)}px 0px` },
      )
      elements.forEach((element) => observer.observe(element))
    }
    const arrived = () => {
      if (!going.current) return
      going.current = false
      watch() // the way there may have been cut short, so look again where it ended
    }
    watch()
    window.addEventListener('resize', watch)
    document.addEventListener('scrollend', arrived)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', watch)
      document.removeEventListener('scrollend', arrived)
    }
  }, [watched, show])

  /** Shows a step, and scrolls to where scrolling would have shown it. */
  const pick = (next: number) => {
    show(next)
    const target = marks && root.current?.querySelectorAll(marks)[next]
    if (!target) return
    const box = target.getBoundingClientRect()
    const top = Math.round(window.scrollY + box.top - (pinned ? BAR - box.height * 0.5 : UNDER - 20))
    if (Math.abs(top - window.scrollY) < 2) return
    going.current = !pinned
    window.scrollTo({ top, behavior: calm ? 'instant' : 'smooth' })
  }

  return { root, step, back, pinned, narrow, pick, show }
}
