'use client'

import { useSyncExternalStore, type CSSProperties } from 'react'
import { Clock } from 'lucide-react'
import { person } from '@/content'

const BHUTAN_OFFSET = 6 * 60 // minutes ahead of UTC; Bhutan has no daylight saving
const DAY = 24 * 60

const subscribe = (onChange: () => void) => {
  const timer = setInterval(onChange, 1000)
  return () => clearInterval(timer)
}
const currentMinute = () => Math.floor(Date.now() / 60_000)

function compareToVisitor() {
  const difference = BHUTAN_OFFSET + new Date().getTimezoneOffset()
  if (difference === 0) return 'Same time as you'
  const hours = Math.floor(Math.abs(difference) / 60)
  const minutes = Math.abs(difference) % 60
  const amount = [hours && `${hours} h`, minutes && `${minutes} min`].filter(Boolean).join(' ')
  return `${amount} ${difference > 0 ? 'ahead of' : 'behind'} you`
}

export default function TimeCard() {
  // The server cannot know the visitor's "now", so it renders a blank clock.
  const minute = useSyncExternalStore(subscribe, currentMinute, () => null)
  const ofDay = minute === null ? null : (minute + BHUTAN_OFFSET) % DAY
  const pad = (n: number) => String(n).padStart(2, '0')
  const text = ofDay === null ? '--:--' : `${pad(Math.floor(ofDay / 60))}:${pad(ofDay % 60)}`
  const progress = (ofDay ?? 0) / DAY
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
        <small>{minute === null ? '' : compareToVisitor()}</small>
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
