'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { links, person } from '@/content'
import { useBhutanClock } from '@/lib/bhutan-clock'
import Globe from './globe'

const COPY = { ready: 'Copy address', done: 'Copied', failed: 'Could not copy' } as const

/** The account name, from the end of its address. */
const handle = (href: string) => new URL(href).pathname.split('/').filter(Boolean).at(-1)

/** Where I am and what time it is there, and the other ways to reach me. */
export default function ReachCard() {
  const { text, compared } = useBhutanClock()
  const [copy, setCopy] = useState<keyof typeof COPY>('ready')

  useEffect(() => {
    if (copy === 'ready') return
    const timer = setTimeout(() => setCopy('ready'), 2500)
    return () => clearTimeout(timer)
  }, [copy])

  return (
    <section className="reach" aria-labelledby="reach-title">
      <div className="reach-place">
        <Globe />
        <p>
          <time>{text}</time>
          <span>in Bhutan. {compared && `${compared}.`}</span>
        </p>
      </div>
      <div className="reach-ways">
        <h2 id="reach-title">Or reach me here</h2>
        <ul>
          <li>
            <a href={`mailto:${person.email}`}>
              <b>Email</b>
              <span>{person.email}</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </li>
          {links.map(({ label, href }) => (
            <li key={href}>
              <a href={href}>
                <b>{label}</b>
                <span>{handle(href)}</span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => {
            // the clipboard is missing on pages without https
            Promise.resolve()
              .then(() => navigator.clipboard.writeText(person.email))
              .then(
                () => setCopy('done'),
                () => setCopy('failed'),
              )
          }}
        >
          {copy === 'done' ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          {COPY[copy]}
        </button>
        <span className="sr-only" role="status">
          {copy === 'ready' ? '' : COPY[copy]}
        </span>
      </div>
    </section>
  )
}
