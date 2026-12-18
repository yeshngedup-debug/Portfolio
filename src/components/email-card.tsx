'use client'

import { useEffect, useState, type CSSProperties } from 'react'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { person } from '@/content'
import { LION } from './logo'

const COPY = { ready: 'Copy address', done: 'Copied', failed: 'Could not copy' } as const

export default function EmailCard() {
  const [copy, setCopy] = useState<keyof typeof COPY>('ready')

  useEffect(() => {
    if (copy === 'ready') return
    const timer = setTimeout(() => setCopy('ready'), 2500)
    return () => clearTimeout(timer)
  }, [copy])

  return (
    <article className="card mail rise" data-open={copy === 'done'} style={{ '--i': 2 } as CSSProperties}>
      <h2 className="card-label">
        <Mail aria-hidden="true" strokeWidth={1.5} />
        By email
      </h2>
      <svg className="envelope" viewBox="0 0 240 230" aria-hidden="true">
        <path className="env-back" d="M10 90h220v130H10z" />
        <path className="env-flap-open" d="M10 90L120 8l110 82z" />
        <g className="env-letter">
          <rect x="28" y="96" width="184" height="142" rx="5" />
          <path d="M46 120h74M46 134h110M46 148h92" />
          <svg x="168" y="108" width="30" height="30" viewBox="0 0 512 512">
            <path d={LION} fillRule="evenodd" />
          </svg>
        </g>
        <path className="env-front" d="M10 90l110 74 110-74v130H10z" />
        <path className="env-fold" d="M10 220l84-73M230 220l-84-73" />
        <g className="env-flap">
          <path d="M10 90h220L120 172z" />
          <circle cx="120" cy="160" r="21" />
          <svg x="105" y="145" width="30" height="30" viewBox="0 0 512 512">
            <path d={LION} fillRule="evenodd" />
          </svg>
        </g>
      </svg>
      <div className="mail-foot">
        <a className="card-link" href={`mailto:${person.email}`}>
          {person.email}
          <ArrowUpRight aria-hidden="true" />
        </a>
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
    </article>
  )
}
