'use client'

import type { CSSProperties } from 'react'
import { Clock } from 'lucide-react'
import { person } from '@/content'
import { useBhutanClock } from '@/lib/bhutan-clock'

export default function TimeCard() {
  const { text, progress, compared } = useBhutanClock()
  const angle = Math.PI * (1 - progress)

  return (
    <article className="card time rise" style={{ '--i': 1 } as CSSProperties}>
      <h2 className="card-label">
        <Clock aria-hidden="true" strokeWidth={1.5} />
        My local time
      </h2>
      <div className="time-now">
        <time>{text}</time>
        <p>in Bhutan</p>
        <small>{compared}</small>
      </div>
      <svg className="dial" viewBox="0 0 300 152" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <defs>
          <linearGradient id="dial-grad">
            <stop offset="0" stopColor="#8f7bf0" />
            <stop offset=".35" stopColor="#f2b84b" />
            <stop offset=".7" stopColor="#ef6f53" />
            <stop offset="1" stopColor="#8f7bf0" />
          </linearGradient>
        </defs>
        <path className="dial-track" d="M20 148a130 130 0 0 1 260 0" />
        <path
          className="dial-fill"
          d="M20 148a130 130 0 0 1 260 0"
          pathLength={1}
          strokeDasharray="1 1"
          strokeDashoffset={1 - progress}
        />
        <circle cx={(150 + 100 * Math.cos(angle)).toFixed(2)} cy={(148 - 100 * Math.sin(angle)).toFixed(2)} r="4" fill="#fff" />
      </svg>
      <div className="time-ends">
        <span>00:00</span>
        <span>
          {person.latitude}° N {person.longitude}° E
        </span>
        <span>24:00</span>
      </div>
    </article>
  )
}
