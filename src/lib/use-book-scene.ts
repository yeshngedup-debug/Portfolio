'use client'

import type { Volume } from './book-scene'
import { useScene } from './use-scene'

/** Gives a shelf of flat books 3D ones. */
export const useBookScene = (books: Volume[]) =>
  useScene<HTMLDivElement>(async (shelf, onLost) => {
    const { createBookScene } = await import('./book-scene')
    return createBookScene(shelf, books, onLost)
  })
