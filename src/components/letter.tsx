'use client'

import { useEffect, useRef } from 'react'
import { person } from '@/content'
import type { LetterScene, Post, Words } from '@/lib/letter-scene'
import { useScene } from '@/lib/use-scene'
import { LION } from './logo'

/** The envelope beside the form, with the letter that is being written in it. */
export default function Letter({ name, message, state }: Words & { state: Post }) {
  const scene = useRef<LetterScene>(null)
  const latest = useRef({ name, message, state })
  const stage = useScene<HTMLDivElement>(async (host, onLost) => {
    const { createLetterScene } = await import('@/lib/letter-scene')
    const made = await createLetterScene(host, { name: person.name, first: person.firstName, lines: ['GCIT', 'Bhutan'], timeZone: person.timeZone }, onLost)
    scene.current = made
    made.write(latest.current)
    made.post(latest.current.state)
    return made
  })

  useEffect(() => {
    latest.current = { name, message, state }
    scene.current?.write({ name, message })
    scene.current?.post(state)
  }, [name, message, state])

  return (
    <div className="letter">
      <div className="letter-stage" ref={stage} data-post={state}>
        {/* without WebGL */}
        <svg className="envelope" viewBox="0 0 240 230" aria-hidden="true">
          <path className="env-back" d="M10 90h220v130H10z" />
          <path className="env-flap-open" d="M10 90L120 8l110 82z" />
          <g className="env-letter">
            <rect x="28" y="30" width="184" height="130" />
            <path d="M46 54h74M46 68h110M46 82h92" />
          </g>
          <path className="env-front" d="M10 90l110 70 110-70v130H10z" />
          <path className="env-fold" d="M10 220l84-77M230 220l-84-77" />
          <g className="env-flap">
            <path d="M10 90h220L120 172z" />
            <circle cx="120" cy="160" r="21" />
            <svg x="105" y="145" width="30" height="30" viewBox="0 0 512 512">
              <path d={LION} fillRule="evenodd" />
            </svg>
          </g>
        </svg>
      </div>
      <button type="button" onClick={() => scene.current?.turn()}>
        Turn it round
      </button>
    </div>
  )
}
