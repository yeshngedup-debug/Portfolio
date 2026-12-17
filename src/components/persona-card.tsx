'use client'

import { useRef, useState } from 'react'
import { person, values } from '@/content'
import AreaChart from './area-chart'
import Logo from './logo'

export default function PersonaCard() {
  const [flipped, setFlipped] = useState(false)
  const front = useRef<HTMLButtonElement>(null)
  const back = useRef<HTMLButtonElement>(null)

  const flip = (to: boolean) => {
    setFlipped(to)
    // keep keyboard focus on the side that is now showing
    requestAnimationFrame(() => (to ? back : front).current?.focus({ preventScroll: true }))
  }

  return (
    <article className="persona rise">
      <div className="persona-inner" data-flipped={flipped}>
        <div className="persona-face persona-front" inert={flipped}>
          <div className="persona-id">
            <span className="crest">
              <Logo />
            </span>
            <h2>{person.name}</h2>
            <p>{person.role}</p>
            <blockquote>{person.quote}</blockquote>
          </div>
          <button ref={front} className="flip" type="button" onClick={() => flip(true)}>
            What I care about
          </button>
        </div>
        <div className="persona-face persona-back" inert={!flipped}>
          <AreaChart />
          <h2>What I care about</h2>
          <ul>
            {values.map((value) => (
              <li key={value}>{value}</li>
            ))}
          </ul>
          <button ref={back} className="flip" type="button" onClick={() => flip(false)}>
            Flip back
          </button>
        </div>
      </div>
    </article>
  )
}
