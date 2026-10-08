'use client'

import gsap from 'gsap'
import { useLayoutEffect, useRef } from 'react'

/**
 * Cinematic entrance for the login surface: the panel's children rise and
 * fade in with a slight stagger. Honors prefers-reduced-motion.
 */
export default function LoginMotion({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from(ref.current!.children, {
        opacity: 0,
        y: 26,
        duration: 0.7,
        stagger: 0.09,
        ease: 'power3.out',
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref} style={{ display: 'flex', flexDirection: 'column', gap: 'inherit' }}>
      {children}
    </div>
  )
}
