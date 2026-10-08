'use client'

import gsap from 'gsap'
import { useLayoutEffect, useRef } from 'react'

/** Rise-and-fade entrance for the admin main panel. */
export default function AdminFadeIn({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from(ref.current, { opacity: 0, y: 22, duration: 0.6, ease: 'power3.out' })
    }, ref)
    return () => ctx.revert()
  }, [])

  return <div ref={ref}>{children}</div>
}
