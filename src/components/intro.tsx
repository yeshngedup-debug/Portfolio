'use client'

import { useEffect, useState, type CSSProperties } from 'react'
import { person } from '@/content'
import Logo from './logo'

// Only the first page load gets the arrival screen, not later visits to the dashboard tab.
let played = false

/** The arrival screen. CSS alone plays and hides it, so it never blocks the page if scripts fail. */
export default function Intro() {
  const [show, setShow] = useState(() => !played)

  useEffect(() => {
    played = true
    const timer = setTimeout(() => setShow(false), 1900)
    return () => clearTimeout(timer)
  }, [])

  if (!show) return null
  return (
    <div className="intro" aria-hidden="true">
      <Logo />
      <div className="intro-name">
        {[...person.name].map((letter, i) => (
          <span key={i} style={{ '--i': i } as CSSProperties}>
            {letter}
          </span>
        ))}
      </div>
      <div className="intro-bar" />
    </div>
  )
}
