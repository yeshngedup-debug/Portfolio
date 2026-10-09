'use client'

import Lenis from 'lenis'
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { useMotionAllowed } from './reduced-motion'

/**
 * LenisProvider — modules 7095 (context) and 8815
 * (provider) of the app-layout chunk.
 *
 * One Lenis instance per page, driven by its own rAF loop;
 * the context exposes it so the mobile menu can stop/start
 * smooth scrolling while the menu is open.
 */

const LenisContext = createContext<Lenis | null>(null)

export function useLenis(): Lenis | null {
  return useContext(LenisContext)
}

export default function LenisProvider({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null)
  const motionAllowed = useMotionAllowed()

  useEffect(() => {
    if (!motionAllowed) return
    const instance = new Lenis()
    let raf = 0
    const loop = (time: number) => {
      instance.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    // Publish through a microtask: the instance is live the
    // moment the loop starts, so React only needs the context
    // value before the first user interaction (menu open).
    queueMicrotask(() => setLenis(instance))
    return () => {
      cancelAnimationFrame(raf)
      instance.destroy()
    }
  }, [motionAllowed])

  return (
    <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
  )
}
