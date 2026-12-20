'use client'

import { useEffect, useRef } from 'react'
import { useCalm } from '@/lib/use-canvas'

const CODE = '0123456789ABCDEF'
const REACH = 90 // how far around the mouse letters are disturbed, in pixels
const SETTLE = 420 // milliseconds until a letter is itself again, and as much again by chance

const FROM = 0.97 // where in the window the first letters settle, from the top
const TO = 0.62 // and where the last ones have
/** The same chance for a letter every time. */
const chance = (i: number) => (Math.imul(i + 3, 2654435761) >>> 0) / 2 ** 32

/**
 * A line that comes out of code as it is scrolled into the window, letter by letter, and goes back when
 * it leaves. Near the mouse its letters turn to code as well, as the lion does. The line never moves.
 */
export default function CodeText({ children }: { children: string }) {
  const root = useRef<HTMLSpanElement>(null)
  const calm = useCalm()

  useEffect(() => {
    const line = root.current
    if (calm || !line) return
    const letters = [...line.querySelectorAll<HTMLElement>('i')]
    const timers = new Map<HTMLElement, ReturnType<typeof setTimeout>>()
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      for (const letter of letters) {
        if (timers.has(letter)) continue
        const box = letter.getBoundingClientRect()
        const away = Math.hypot(event.clientX - box.left - box.width / 2, event.clientY - box.top - box.height / 2) / REACH
        if (Math.random() < away + 0.1) continue
        letter.dataset.code = CODE[Math.floor(Math.random() * CODE.length)]
        timers.set(
          letter,
          setTimeout(() => {
            delete letter.dataset.code
            timers.delete(letter)
          }, SETTLE + Math.random() * SETTLE),
        )
      }
    }
    let frame = 0
    const read = () => {
      frame = 0
      const { top } = line.getBoundingClientRect()
      const tall = window.innerHeight
      if (top > tall * 1.3 || top < -200) return
      // a line at the foot of a page never gets any higher than the page lets it
      const lowest = top - (document.documentElement.scrollHeight - tall - window.scrollY)
      const end = Math.max(TO * tall, lowest)
      const start = FROM * tall
      const way = start - end < 60 ? 1 : (start - top) / (start - end)
      letters.forEach((letter, i) => {
        if (timers.has(letter)) return
        if (way >= (i / letters.length) * 0.7 + chance(i) * 0.3) delete letter.dataset.code
        else letter.dataset.code = CODE[Math.floor(chance(i * 31 + Math.floor(top / 28)) * CODE.length)]
      })
    }
    const onScroll = () => {
      frame ||= requestAnimationFrame(read)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    line.addEventListener('pointermove', onMove)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      line.removeEventListener('pointermove', onMove)
      for (const timer of timers.values()) clearTimeout(timer)
      for (const letter of letters) delete letter.dataset.code
    }
  }, [calm])

  return (
    <>
      <span className="sr-only">{children}</span>
      <span className="code-text" ref={root} aria-hidden="true">
        {children.split(' ').map((word, i) => (
          <span key={i}>
            {i > 0 && ' '}
            <b>
              {[...word].map((letter, j) => (
                <i key={j}>{letter}</i>
              ))}
            </b>
          </span>
        ))}
      </span>
    </>
  )
}
