'use client'

import { motion, useAnimation } from 'framer-motion'
import { useEffect, useState } from 'react'

/**
 * IntroOverlay — module 1966 of the home-page chunk.
 *
 * The full-screen brand curtain that slides up on load
 * (2s, power-ish ease) with a morphing SVG path beneath it
 * (4s easeOut). It unmounts on animation complete — or
 * 2.6s after mount, whichever comes first — so the settled
 * capture the fidelity gate takes never includes it.
 *
 * The `intro-curtain` class is what keeps that guarantee honest. This is a
 * client component, so every dismissal above runs only if the scripts load
 * and hydrate — and the curtain sits at z-15 over the whole viewport with an
 * SVG path that resolves to black (its `fill-secondary-400` has no rule in
 * the generated stylesheet). Any failure to run JS therefore left a black
 * screen on top of an otherwise complete document, with nothing able to
 * clear it. The stylesheet yields the same class 2.6s after load regardless,
 * so a healthy page is untouched and a broken one recovers by itself.
 */
function Overlay({ onAnimationComplete }: { onAnimationComplete: () => void }) {
  const controls = useAnimation()

  useEffect(() => {
    controls.start({
      y: ['0vh', '-100vh'],
      transition: { duration: 2, ease: [0.2, 0.38, 0.09, 0.91] },
    })
  }, [controls])

  return (
    <motion.div
      className="intro-curtain fixed top-0 left-0 z-[15] flex h-screen w-screen bg-secondary-400 "
      initial={{ y: '0vh' }}
      animate={controls}
      onAnimationComplete={onAnimationComplete}
    >
      <svg
        className="absolute top-0 w-full h-full"
        viewBox="0 0 926 1000"
        preserveAspectRatio="none"
        style={{ height: 'calc(100% + 300px)' }}
      >
        <motion.path
          className="fill-secondary-400"
          d="M0 0 L926 0 L926 1000 Q463 730 0 1000 L0 0"
          animate={{
            d: [
              'M0 0 L926 0 L926 1000 Q463 730 0 1000 L0 0',
              'M0 0 L926 0 L926 0 Q463 0 0 0 L0 0',
            ],
          }}
          transition={{ duration: 4, ease: 'easeOut' }}
        />
      </svg>
    </motion.div>
  )
}

export default function IntroOverlay() {
  const [mounted, setMounted] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => {
      const t2 = setTimeout(() => setMounted(false), 2500)
      return () => clearTimeout(t2)
    }, 100)
    return () => clearTimeout(t)
  }, [])

  return mounted ? (
    <Overlay onAnimationComplete={() => setMounted(false)} />
  ) : null
}
