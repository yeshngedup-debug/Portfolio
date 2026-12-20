'use client'

import { useActionState, useCallback, useEffect, useRef, useState } from 'react'
import { Send } from 'lucide-react'
import { sendMessage, type ContactState } from '@/app/contact/actions'
import { person, services } from '@/content'
import Letter from './letter'

const LONGEST = 2000
/** The first line of a message about a service. */
const opening = (title: string) => `Hello ${person.firstName}, I would like to talk about ${title}. `
const FIELDS = [
  { name: 'name', label: 'Name', autoComplete: 'name', maxLength: 100 },
  { name: 'email', label: 'Email', autoComplete: 'email', maxLength: 200 },
  { name: 'message', label: 'Message', autoComplete: 'off', maxLength: LONGEST, placeholder: 'What do you want to build, and who is it for?' },
] as const

const INITIAL: ContactState = { ok: false }

export default function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, INITIAL)
  const [words, setWords] = useState({ name: '', message: '' })
  const root = useRef<HTMLElement>(null)
  const [about, setAbout] = useState<string | null>(null)
  // fields changed since the last answer: what it said about them no longer holds
  const [changed, setChanged] = useState<{ since: ContactState; names: string[] }>({ since: INITIAL, names: [] })

  // Picking a service writes the first line, but never over someone's own words.
  const pick = useCallback((title: string) => {
    const message = root.current?.querySelector('textarea')
    if (!message) return
    const ours = !message.value || services.some((service) => message.value === opening(service.title))
    if (ours) {
      message.value = opening(title)
      setWords((now) => ({ ...now, message: message.value }))
    }
    setAbout(title)
    return message
  }, [])

  // A service picked on the dashboard starts the message. Only names we know are used.
  useEffect(() => {
    const about = new URLSearchParams(window.location.search).get('about')
    // a frame later, so the choice shows after the page has settled
    const frame = requestAnimationFrame(() => {
      if (services.some(({ title }) => title === about)) pick(about!)
    })
    return () => cancelAnimationFrame(frame)
  }, [pick])

  // After an answer comes back, move focus to what needs attention.
  useEffect(() => {
    root.current?.querySelector<HTMLElement>('[aria-invalid="true"], [data-result]')?.focus({ preventScroll: state.ok })
    // the envelope turns round to be postmarked: on a phone it is above the form
    if (state.ok) root.current?.scrollIntoView({ block: 'start' })
  }, [state])

  return (
    <section className="post" ref={root} aria-label="Write to me">
      <Letter {...words} state={state.ok ? 'sent' : pending ? 'sending' : 'writing'} />
      {state.ok ? (
        <div className="sent" data-result tabIndex={-1}>
          <h2>Message sent</h2>
          <p>Thank you. I will get back to you by email.</p>
        </div>
      ) : (
      <form
        className="write"
        action={action}
        noValidate
        onInput={(event) => {
          // it is also written on the letter beside the form
          const field = event.target as HTMLInputElement
          if (state.fieldErrors) setChanged((now) => ({ since: state, names: now.since === state ? [...now.names, field.name] : [field.name] }))
          if (field.name === 'name' || field.name === 'message') setWords((now) => ({ ...now, [field.name]: field.value }))
        }}
      >
        <h2>
          Hello {person.firstName},
        </h2>
        <div className="needs" role="group" aria-label="What is it about?">
          {services.map(({ title }) => (
            <button key={title} type="button" aria-pressed={title === about} onClick={() => pick(title)?.focus()}>
              {title}
            </button>
          ))}
        </div>
        {FIELDS.map(({ name, label, ...rest }) => {
          const error = changed.since === state && changed.names.includes(name) ? undefined : state.fieldErrors?.[name]?.[0]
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
              {words.message.length} / {LONGEST}
            </span>
            <span className="sr-only" id="limit">
              Up to {LONGEST} characters
            </span>
          </small>
        </footer>
      </form>
      )}
    </section>
  )
}
