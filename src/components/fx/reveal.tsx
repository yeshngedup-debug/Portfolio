'use client'

import { useEffect, useState } from 'react'

/**
 * Reveal — module 6929 of the home-page chunk.
 *
 * Flips a wrapper from opacity-0 to opacity-100 after a
 * delay (600ms default). The header's tagline and nav
 * items start hidden and fade in once the effect fires,
 * which is why the settled capture shows the header.
 */
export default function Reveal({
  children,
  delay = 600,
  className = '',
  as: Tag = 'div',
}: {
  children: React.ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'li'
}) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay)
    return () => clearTimeout(t)
  }, [delay])

  return (
    <Tag
      className={`transition-all duration-500 ease-in transform ${
        visible ? 'opacity-100' : 'opacity-0'
      } ${className}`}
    >
      {children}
    </Tag>
  )
}
