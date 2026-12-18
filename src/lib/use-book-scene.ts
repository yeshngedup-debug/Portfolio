'use client'

import { useEffect, useRef } from 'react'
import type { BookScene, Volume } from './book-scene'
import { useCalm } from './use-canvas'

/**
 * Gives a shelf of flat books 3D ones. The flat books come with the page; the 3D code loads when the
 * shelf nears the screen and draws over them. Without WebGL the flat ones simply stay.
 */
export function useBookScene(books: Volume[]) {
  const host = useRef<HTMLDivElement>(null)
  const scene = useRef<BookScene | null>(null)
  const calm = useCalm()
  const latest = useRef({ books, calm })

  useEffect(() => {
    latest.current = { books, calm }
  })

  useEffect(() => {
    scene.current?.setCalm(calm)
  }, [calm])

  useEffect(() => {
    const element = host.current
    if (!element) return
    let left = false
    const start = async () => {
      const { createBookScene } = await import('./book-scene')
      if (left) return
      const made = await createBookScene(element, latest.current.books, () => {
        scene.current = null
      })
      if (left) return made.dispose()
      scene.current = made
      made.setCalm(latest.current.calm)
    }
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.at(-1)?.isIntersecting) return
        near.disconnect()
        start().catch((error: unknown) => console.warn('The 3D shelf is off, showing the flat one.', error))
      },
      { rootMargin: '300px' },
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
