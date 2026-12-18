'use client'

import { useActionState, useEffect, useRef, useState, type CSSProperties } from 'react'
import { PenLine, Send } from 'lucide-react'
import { sendMessage, type ContactState } from '@/app/contact/actions'
import { person } from '@/content'
import { postLetters } from '@/lib/letters'
import Stamp from './stamp'

const LONGEST = 2000
const FIELDS = [
  { name: 'name', label: 'Name', autoComplete: 'name', maxLength: 100 },
  { name: 'email', label: 'Email', autoComplete: 'email', maxLength: 200 },
  { name: 'message', label: 'Message', autoComplete: 'off', maxLength: LONGEST },
] as const

const INITIAL: ContactState = { ok: false }

export default function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, INITIAL)
  const [length, setLength] = useState(0)
  const root = useRef<HTMLElement>(null)

  // After an answer comes back, move focus to what needs attention.
  useEffect(() => {
    root.current?.querySelector<HTMLElement>('[aria-invalid="true"], [data-result]')?.focus()
    if (state.ok) postLetters('THANK YOU')
  }, [state])

  if (state.ok) {
    return (
      <section className="card write" ref={root}>
        <div className="sent" data-result tabIndex={-1}>
          <Stamp sentOn={new Date()} />
          <h2>Message sent</h2>
          <p>Thank you. I will get back to you by email.</p>
        </div>
      </section>
    )
  }

  return (
    <section className="card write rise" ref={root} style={{ '--i': 1 } as CSSProperties}>
      <header>
        <div>
          <h2 className="card-label">
            <PenLine aria-hidden="true" strokeWidth={1.5} />
            Write to me
          </h2>
          <p>
            To {person.name}, <span>Bhutan</span>
          </p>
        </div>
        <Stamp />
      </header>
      <form
        action={action}
        noValidate
        onInput={(event) => {
          // each letter typed is also flown to Bhutan on the globe beside the form
          postLetters((event.nativeEvent as InputEvent).data ?? '')
          if (event.target instanceof HTMLTextAreaElement) setLength(event.target.value.length)
        }}
      >
        {FIELDS.map(({ name, label, ...rest }) => {
          const error = state.fieldErrors?.[name]?.[0]
          const props = {
            ...rest,
            id: name,
            name,
            required: true,
            defaultValue: state.values?.[name],
            'aria-invalid': Boolean(error),
            'aria-describedby': [error && `${name}-error`, name === 'message' && 'limit'].filter(Boolean).join(' ') || undefined,
          }
          return (
            <div className={`field field-${name}`} key={name}>
              <label htmlFor={name}>{label}</label>
              {name === 'message' ? <textarea {...props} /> : <input type={name === 'email' ? 'email' : 'text'} {...props} />}
              {error && (
                <p className="error" id={`${name}-error`}>
                  {error}
                </p>
              )}
            </div>
          )
        })}
        <div className="trap" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        {state.error && (
          <p className="error" data-result tabIndex={-1} role="alert">
            {state.error}
          </p>
        )}
        <footer>
          <button className="btn" type="submit" disabled={pending}>
            {pending ? 'Sending' : 'Send message'}
            <Send aria-hidden="true" />
          </button>
          <small>
            All fields are needed
            <span aria-hidden="true">
              {length} / {LONGEST}
            </span>
            <span className="sr-only" id="limit">
              Up to {LONGEST} characters
            </span>
          </small>
        </footer>
      </form>
    </section>
  )
}
