'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useMotionAllowed } from './reduced-motion'

/**
 * WordReveal — the `f` component of the home-page chunk.
 *
 * Renders text one word per inline-block span (each with
 * pr-2, which is where the rendered word spacing comes
 * from — the source string carries no spaces between
 * words in the DOM). Each word rises with a staggered
 * easeOut; `delayperwords` (sic — the chunk's prop name)
 * is the per-word stagger.
 */
export default function WordReveal({
  text,
  className = '',
  once = true,
  delay = 0,
  delayperwords = 0,
}: {
  text: string
  className?: string
  once?: boolean
  delay?: number
  delayperwords?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once })
  const motionAllowed = useMotionAllowed()
  const words = text.split(' ')
  // Reduced motion: no reveal — render the settled state at once.
  const animState = motionAllowed ? (inView ? 'visible' : 'hidden') : 'visible'
  const initial = motionAllowed ? 'hidden' : false

  return (
    <div ref={ref} className="overflow-hidden">
      {/* Each word is its own span with spacing from pr-2, so the animated
          stream has no whitespace text nodes and reads run-together. Expose
          the real string here and hide the animated glyphs from AT. */}
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden="true"
        className={`${className}`}
        initial={initial}
        animate={animState}
        variants={{ hidden: {}, visible: {} }}
      >
        {words.map((word, i) => (
          <motion.span
            key={i}
            className="inline-block pr-2"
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
                  delay: delay + i * delayperwords,
                },
              },
            }}
          >
            {word}
          </motion.span>
        ))}
      </motion.span>
    </div>
  )
}
