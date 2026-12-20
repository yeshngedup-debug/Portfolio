'use client'

import { useEffect, useRef } from 'react'
import { useCalm } from './use-canvas'

export type Scene = { setCalm: (calm: boolean) => void; choose?: (index: number) => void; dispose: () => void }

/**
 * Puts a 3D scene over a flat version that comes with the page. `create` should import the 3D code
 * itself, as it only runs once the element nears the screen. Without WebGL the flat version simply stays.
 */
export function useScene<T extends HTMLElement>(create: (host: T, onLost: () => void) => Promise<Scene>, chosen = 0) {
  const host = useRef<T>(null)
  const scene = useRef<Scene | null>(null)
  const calm = useCalm()
  const latest = useRef({ create, calm, chosen })

  useEffect(() => {
    latest.current = { create, calm, chosen }
  })

  useEffect(() => {
    scene.current?.setCalm(calm)
  }, [calm])

  useEffect(() => {
    scene.current?.choose?.(chosen)
  }, [chosen])

  useEffect(() => {
    const element = host.current
    if (!element) return
    let left = false
    const start = async () => {
      if (left) return
      const made = await latest.current.create(element, () => {
        scene.current = null
      })
      if (left) return made.dispose()
      scene.current = made
      made.choose?.(latest.current.chosen)
      made.setCalm(latest.current.calm)
    }
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.at(-1)?.isIntersecting) return
        near.disconnect()
        // in a quiet moment, as building a scene takes a while
        const begin = () => start().catch((error: unknown) => console.warn('The 3D scene is off, showing the flat one.', error))
        if ('requestIdleCallback' in window) window.requestIdleCallback(begin, { timeout: 800 })
        else begin()
      },
      { rootMargin: '1400px 0px' },
    )
    near.observe(element)
    return () => {
      left = true
      near.disconnect()
      scene.current?.dispose()
      scene.current = null
    }
  }, [])

  return host
}
