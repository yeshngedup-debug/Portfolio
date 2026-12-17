'use client'

import { useActionState, useEffect, useRef } from 'react'
import { sendMessage, type ContactState } from '@/app/contact/actions'

const FIELDS = [
  { name: 'name', label: 'Name', autoComplete: 'name', maxLength: 100 },
  { name: 'email', label: 'Email', autoComplete: 'email', maxLength: 200 },
  { name: 'message', label: 'Message', autoComplete: 'off', maxLength: 2000 },
] as const

const INITIAL: ContactState = { ok: false }

export default function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, INITIAL)
  const root = useRef<HTMLDivElement>(null)

  // After an answer comes back, move focus to what needs attention.
  useEffect(() => {
    root.current?.querySelector<HTMLElement>('[aria-invalid="true"], [data-result]')?.focus()
  }, [state])

  if (state.ok) {
    return (
      <div className="contact-form" ref={root}>
        <div className="sent" data-result tabIndex={-1}>
          <h2>Message sent</h2>
          <p>Thank you. I will get back to you by email.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="contact-form" ref={root}>
      <form action={action} noValidate>
        {FIELDS.map(({ name, label, ...rest }) => {
          const error = state.fieldErrors?.[name]?.[0]
          const props = {
            ...rest,
            id: name,
            name,
            required: true,
            defaultValue: state.values?.[name],
            'aria-invalid': Boolean(error),
            'aria-describedby': error ? `${name}-error` : undefined,
          }
          return (
            <div className="field" key={name}>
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
          <p className="error field" data-result tabIndex={-1} role="alert">
            {state.error}
          </p>
        )}
        <button className="btn" type="submit" disabled={pending}>
          {pending ? 'Sending' : 'Send message'}
        </button>
      </form>
    </div>
  )
}
