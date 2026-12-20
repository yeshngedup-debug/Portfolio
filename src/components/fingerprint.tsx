'use client'

import { useEffect, useId, useRef, useState, type CSSProperties } from 'react'
import { usePathname } from 'next/navigation'
import { useCalm } from '@/lib/use-canvas'
import { clamp } from '@/lib/use-steps'
import CodeText from './code-text'

const BITS = 256

const toBits = (bytes: Uint8Array) => Array.from({ length: BITS }, (_, i) => ((bytes[i >> 3]! >> (7 - (i % 8))) & 1) === 1)

/** The SHA-256 of a text, worked out by the browser. Null where it cannot, such as on a page without https. */
async function fingerprint(text: string) {
  if (!globalThis.crypto?.subtle) return null
  return toBits(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))))
}

type Print = { bits: boolean[]; changed: boolean[] }
const BLANK: Print = { bits: Array<boolean>(BITS).fill(false), changed: Array<boolean>(BITS).fill(false) }

/** The fingerprint of a text, and which squares differ from the one before. */
function useFingerprint(text: string) {
  const [print, setPrint] = useState(BLANK)
  useEffect(() => {
    let stale = false
    fingerprint(text).then((bits) => {
      if (stale || !bits) return
      setPrint((before) => ({ bits, changed: before === BLANK ? BLANK.changed : bits.map((bit, i) => bit !== before.bits[i]) }))
    })
    return () => {
      stale = true
    }
  }, [text])
  return print
}

/** One square for each bit: large for 1, small for 0, and saffron if it has just flipped. */
const Squares = ({ bits, changed }: Print) => (
  <div className="squares" aria-hidden="true">
    {bits.map((bit, i) => (
      <i key={i} data-on={bit} data-changed={changed[i]} style={{ '--n': (i % 16) + (i >> 4) } as CSSProperties} />
    ))}
  </div>
)

/** How many letters scrolling has typed: the first as the section comes in, the last once it is in the middle. */
function useTyped(length: number, on: boolean, onTaken: (text: string) => void) {
  const root = useRef<HTMLElement>(null)
  const [typed, setTyped] = useState(length)
  const taken = useRef(onTaken)
  useEffect(() => {
    if (!on) return
    const read = () => {
      // someone may have started to type before the page was ready to notice
      if (!root.current) return
      const field = root.current.querySelector('input')
      if (field && field === document.activeElement) return taken.current(field.value)
      const { top } = root.current.getBoundingClientRect()
      const way = clamp((0.8 - top / window.innerHeight) / 0.6)
      setTyped(Math.max(1, Math.round(way * length)))
    }
    read()
    window.addEventListener('scroll', read, { passive: true })
    return () => window.removeEventListener('scroll', read)
  }, [length, on])
  return { root, typed: on ? typed : length }
}

/** Type, and see how much of the fingerprint one letter changes. Until someone does, scrolling types it. */
export default function Fingerprint({ start }: { start: string }) {
  const [own, setOwn] = useState<string | null>(null) // what the visitor typed
  const calm = useCalm()
  const { root, typed } = useTyped(start.length, own === null && !calm, setOwn)
  const text = own ?? start.slice(0, typed)
  const print = useFingerprint(text)
  const flipped = print.changed.filter(Boolean).length
  const id = useId()
  return (
    <section className="fingerprint" ref={root} aria-labelledby={`${id}-title`}>
      <div>
        <h2 id={`${id}-title`}>
          <CodeText>Change one letter</CodeText>
        </h2>
        <p>
          SHA-256 turns any text into 256 bits, drawn here as squares. It is used to check that a file has not been changed, because even one
          different letter flips about half of them. The band under the menu is made the same way, from the address of each page.
        </p>
        <label htmlFor={id}>Type something</label>
        <input
          id={id}
          type="text"
          value={text}
          maxLength={200}
          autoComplete="off"
          spellCheck={false}
          onFocus={(event) => setOwn(event.target.value)}
          onChange={(event) => setOwn(event.target.value)}
        />
        <p className="fingerprint-count" role={own === null ? undefined : 'status'}>
          {flipped ? `${flipped} of ${BITS} squares flipped.` : 'What you type stays on this page.'}
        </p>
      </div>
      <Squares {...print} />
    </section>
  )
}

/** The fingerprint of the address that was asked for. */
export function AddressFingerprint() {
  const path = usePathname()
  return (
    <figure>
      <Squares {...useFingerprint(path)} />
      <figcaption>The SHA-256 fingerprint of this address</figcaption>
    </figure>
  )
}

/**
 * A band under the menu with the fingerprint of the page that is open, so every page has a pattern of
 * its own. It stays when the page changes, and the squares that differ flip over.
 */
export function PagePattern() {
  const { bits, changed } = useFingerprint(usePathname())
  return (
    <div className="pattern" aria-hidden="true">
      {bits.map((bit, i) => (
        <i key={i} data-on={bit} data-changed={changed[i]} style={{ '--n': i % 128 } as CSSProperties} />
      ))}
    </div>
  )
}
