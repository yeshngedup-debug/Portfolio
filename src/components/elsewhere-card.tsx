'use client'

import { useEffect, useState, type CSSProperties } from 'react'
import { ArrowUpRight, AtSign } from 'lucide-react'
import { links } from '@/content'
import { useCalm } from '@/lib/use-canvas'
import ParticleText from './particle-text'

/** The account name, from the end of its address. */
const handle = (href: string) => new URL(href).pathname.split('/').filter(Boolean).at(-1)

export default function ElsewhereCard() {
  const calm = useCalm()
  const [current, setCurrent] = useState(0)
  const [held, setHeld] = useState(false)

  useEffect(() => {
    if (calm || held) return
    const timer = setTimeout(() => setCurrent((current + 1) % links.length), 3500)
    return () => clearTimeout(timer)
  }, [calm, held, current])

  return (
    <article className="card elsewhere rise" style={{ '--i': 3 } as CSSProperties}>
      <h2 className="card-label">
        <AtSign aria-hidden="true" strokeWidth={1.5} />
        Elsewhere
      </h2>
      <div className="elsewhere-name">
        <ParticleText text={links[current]!.label} size={64} />
      </div>
      <ul
        className="reach"
        onPointerLeave={(event) => setHeld(event.currentTarget.contains(document.activeElement))}
        onBlur={() => setHeld(false)}
      >
        {links.map(({ label, href }, i) => {
          const show = () => {
            setCurrent(i)
            setHeld(true)
          }
          return (
            <li key={href} data-on={i === current}>
              <a href={href} onPointerEnter={show} onFocus={show}>
                <b>{label}</b>
                <small>{handle(href)}</small>
                <ArrowUpRight aria-hidden="true" />
              </a>
            </li>
          )
        })}
      </ul>
    </article>
  )
}
