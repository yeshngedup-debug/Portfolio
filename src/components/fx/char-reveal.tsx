'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useMotionAllowed } from './reduced-motion'

/**
 * CharReveal — the `u` component of the home-page chunk.
 *
 * Renders text one character per inline-block span; each
 * character rises from below (y: 100% → 0) with a staggered
 * easeOut. Spaces render as nbsp so the glyph stream keeps
 * its width while every span is position-transformable.
 */
export default function CharReveal({
  text,
  className = '',
  delayPerChar = 0.05,
  once = true,
  delay = 0,
}: {
  text: string
  className?: string
  delayPerChar?: number
  once?: boolean
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once })
  const motionAllowed = useMotionAllowed()
  const chars = text.split('')
  // Reduced motion: no reveal — render the settled state at once.
  const animState = motionAllowed ? (inView ? 'visible' : 'hidden') : 'visible'
  const initial = motionAllowed ? 'hidden' : false

  return (
    <div ref={ref} className="overflow-hidden">
      {/* The per-character spans read as "Y-E-S-H-E-Y" to assistive tech, so
          the real string is exposed here and the animated glyphs are hidden. */}
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden="true"
        className={`${className}`}
        initial={initial}
        animate={animState}
        variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
      >
        {chars.map((char, i) => (
          <motion.span
            key={i}
            className="inline-block"
            initial={initial}
            animate={animState}
            variants={{
              hidden: { y: '100%', opacity: 0 },
              visible: {
                y: 0,
                opacity: 1,
                transition: {
                  ease: 'easeOut',
                  duration: 0.4,
                  delay: delay + i * delayPerChar,
                },
              },
            }}
          >
            {char === ' ' ? ' ' : char}
          </motion.span>
        ))}
      </motion.span>
    </div>
  )
}
