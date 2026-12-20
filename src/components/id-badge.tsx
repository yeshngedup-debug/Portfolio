'use client'

import { useEffect, useRef, useState } from 'react'
import { person } from '@/content'
import { useScene } from '@/lib/use-scene'
import { useMedia } from '@/lib/use-steps'
import Logo from './logo'

/** My badge from an event, on its strap. It turns over by itself beside the part marked with `data-badge`. */
export default function IdBadge() {
  const [side, setSide] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const beside = !useMedia('(max-width: 760px)') // on a phone the words are below it, out of sight
  const turn = () => setSide((now) => 1 - now)
  const stage = useScene<HTMLDivElement>(async (host, onLost) => {
    const { createBadgeScene } = await import('@/lib/badge-scene')
    return createBadgeScene(host, { name: person.name, role: person.role, place: 'Thimphu, Bhutan' }, turn, onLost)
  }, side)

  useEffect(() => {
    const part = beside && root.current?.parentElement?.querySelector('[data-badge]')
    if (!part) return
    // the window shrunk to a line across its middle
    const watch = new IntersectionObserver(([entry]) => entry && setSide(entry.isIntersecting ? 1 : 0), { rootMargin: '-50% 0px -49% 0px' })
    watch.observe(part)
    return () => watch.disconnect()
  }, [beside])

  return (
    <div className="badge" ref={root}>
      <div className="badge-stage" ref={stage}>
        {/* without WebGL */}
        <div className="badge-flat" aria-hidden="true">
          <Logo />
          <b>{person.name}</b>
          <span>{person.role}</span>
        </div>
      </div>
      <button type="button" aria-pressed={side === 1} onClick={turn}>
        Turn it over
      </button>
    </div>
  )
}
