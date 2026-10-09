'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { useMotionAllowed } from './reduced-motion'

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

/**
 * ScrambleText — the `I` component of the home-page chunk.
 *
 * While in view, the label cycles through random capitals
 * left-to-right until it resolves to the real text (the
 * reveal front advances by a third of a character per
 * tick, so it settles in roughly `duration` ms). The
 * settled state is deterministic, which is what the
 * fidelity gate's 6s capture relies on.
 */
export default function ScrambleText({
  text,
  className = '',
  delay = 0,
  duration = 1000,
}: {
  text: string
  className?: string
  delay?: number
  duration?: number
}) {
  const textRef = useRef<HTMLSpanElement>(null)
  const inViewRef = useRef<HTMLSpanElement>(null)
  const inView = useInView(inViewRef, { once: true })
  const motionAllowed = useMotionAllowed()
  const [done, setDone] = useState(false)

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined
    // Reduced motion: never scramble — the settled text is already rendered.
    if (!motionAllowed || !inView || done || !textRef.current) return
    const el = textRef.current
    let progress = 0
    const tickDelay = duration / (3 * text.length)
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        el.innerText = text
          .split('')
          .map((char, i) =>
            i < progress
              ? text[i]
              : ALPHABET[Math.floor(26 * Math.random())],
          )
          .join('')
        if (progress >= text.length) {
          clearInterval(interval)
          setDone(true)
        }
        progress += 1 / 3
      }, tickDelay)
    }, delay)
    return () => {
      clearTimeout(timeout)
      if (interval) clearInterval(interval)
    }
  }, [inView, delay, duration, text, done, motionAllowed])

  return (
    <span className={`font-mono cursor-default ${className}`}>
      {/* The scramble overwrites the visible text with random glyphs while
          it resolves, so expose the real string here and hide the glyphs. */}
      <span className="sr-only">{text}</span>
      <span
        ref={(node) => {
          textRef.current = node
          inViewRef.current = node
        }}
        aria-hidden="true"
      >
        {text}
      </span>
    </span>
  )
}
