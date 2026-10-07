'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLayoutEffect, useRef, useState } from 'react'
import WordReveal from './fx/word-reveal'

gsap.registerPlugin(ScrollTrigger)

/**
 * ContactForm — the `F` component of the home-page chunk.
 *
 * A mailto-powered form: validation runs on submit and on
 * Enter (which the form-level keydown otherwise swallows),
 * then navigates to a prefilled mailto: link. The honeypot
 * input silently discards bot submissions.
 */
function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [, setSubmitted] = useState('')

  const validate = () => {
    const errs: Record<string, string> = {}
    if (form.email.trim() && !/^\S+@\S+\.\S+$/.test(form.email)) {
      errs.email = 'Please enter a valid email.'
    }
    if (!form.message.trim()) {
      errs.message = 'Please enter your message.'
    }
    return errs
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const honeypot = (e.target as HTMLFormElement).elements.namedItem('hp')
    if (honeypot && (honeypot as HTMLInputElement).value) return
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    const mailto =
      'mailto:yeshngedup@gmail.com?subject=' +
      encodeURIComponent('Project inquiry from ' + (form.name || 'visitor')) +
      '&body=' +
      encodeURIComponent(
        'Name: ' +
          form.name +
          `\nEmail: ` +
          form.email +
          `\n\nMessage:\n` +
          form.message,
      )
    window.location.href = mailto
    setForm({ name: '', email: '', message: '' })
  }

  const handleEnter =
    (field: 'name' | 'email' | 'message') =>
    (e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      if (e.key !== 'Enter') return
      e.preventDefault()
      const errs: Record<string, string> = {}
      if (field === 'name') {
        if (!form.name.trim()) errs.name = 'Please enter your name.'
      } else if (field === 'email') {
        if (form.email.trim()) {
          if (!/^\S+@\S+\.\S+$/.test(form.email)) {
            errs.email = 'Please enter a valid email.'
          }
        } else {
          errs.email = 'Please enter your email.'
        }
      } else {
        if (!form.message.trim()) errs.message = 'Please enter a message.'
      }
      setErrors((prev) => ({ ...prev, ...errs }))
    }

  return (
    <section
      id="Contact"
      className="sm:w-[36rem] w-[100%]  mx-auto my-10 px-6 sm:px-10 xl:px-14 py-12 rounded-2xl backdrop-blur-xl bg-[rgba(209,209,199,0.05)] border border-[rgba(255,255,255,0.1)] shadow-[0_4px_30px_rgba(0,0,0,0.1)]"
    >
      <h2 className="text-center text-[length:var(--text-h4)] font-medium mb-8 text-[var(--color-accent-200)] tracking-tight">
        Have a project in mind?{' '}
      </h2>
      <form
        noValidate
        className="space-y-4 gform"
        method="POST"
        onSubmit={handleSubmit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') e.preventDefault()
        }}
      >
        <input
          type="text"
          name="hp"
          style={{ display: 'none' }}
          tabIndex={-1}
          autoComplete="off"
        />
        <div>
          <input
            type="text"
            name="name"
            aria-label="Your name"
            placeholder="Your name"
            onKeyDown={handleEnter('name')}
            value={form.name}
            onChange={handleChange}
            className="w-full placeholder:font-[400] font-normal text-[length:var(--text-base)] rounded-xl px-4 py-3 bg-white/5 border border-white/10 text-[var(--color-text-bg)] placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 transition"
          />
          <p
            className={`text-red-400 text-sm mt-1 h-5 transition-all duration-300 ${
              errors.name ? 'opacity-100 visible' : 'opacity-0 invisible'
            }`}
          >
            {errors.name || ''}
          </p>
        </div>
        <div className="relative">
          <input
            onKeyDown={handleEnter('email')}
            type="email"
            name="email"
            aria-label="Your email address"
            placeholder="Your email address"
            value={form.email}
            onChange={handleChange}
            className="w-full placeholder:font-[400]  text-[length:var(--text-base)] font-normal rounded-xl px-4 py-3 bg-white/5 border border-white/10 text-[var(--color-text-bg)] placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 transition"
          />
          <p
            className={`text-red-400 text-sm mt-1 transition-all duration-300 ${
              errors.email ? 'opacity-100 visible' : 'opacity-0 invisible'
            }`}
          >
            {errors.email || ''}
          </p>
        </div>
        <div>
          <textarea
            name="message"
            aria-label="Tell me about your business or project"
            placeholder="Tell me about your business or project"
            rows={5}
            value={form.message}
            onChange={handleChange}
            onKeyDown={handleEnter('message')}
            required
            className="w-full placeholder:font-[400] font-normal rounded-xl px-4 py-3 bg-white/5 border border-white/10 text-[var(--color-text-bg)] placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 transition resize-none"
          />
          <p
            className={`text-red-400 text-sm mt-1 h-5 transition-all duration-300 ${
              errors.message ? 'opacity-100 visible' : 'opacity-0 invisible'
            }`}
          >
            {errors.message || ''}
          </p>
        </div>
        <button
          type="submit"
          className={`
    w-full
    px-6 py-3 rounded-xl font-semibold tracking-wide text-[length:var(--text--small)]
    transition-all duration-100

    bg-[var(--color-accent-200)] text-black hover:bg-white active:scale-[0.98] active:shadow-inner
  `}
        >
          Send via email
        </button>
        <p className="text-[--color-accent-400] text-center">
          Your email client should open shortly. Looking forward to hearing from
          you!
        </p>
      </form>
    </section>
  )
}

/**
 * CloserSection — the `q` component of the home-page chunk.
 *
 * The "Let's Make It Happen" panel that scrubs upward
 * (y -100, power1.out) as it leaves the viewport. The
 * server render carries a linear-gradient background
 * class the compiled stylesheet has no rule for, so the
 * settled panel is transparent and the page's onyx body
 * shows through. The classes are kept verbatim: the page
 * ships the export's compiled CSS (no class generation), so
 * they stay rule-less exactly as on the live page.
 */
export default function CloserSection() {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(ref.current, {
        y: -100,
        ease: 'power1.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 100%',
          end: 'top -60%',
          scrub: true,
        },
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={ref}
      className=" section-padding-x translate-y-[-20vh] sm:translate-y-[-80vh] py-[var(--space-lg)] "
    >
      <div className="relative flex h-full w-full flex-col items-center justify-between rounded-md bg-[linear-gradient(0deg,_#000000,_#000000)] bg-cover  border border-white/10 shadow-lg backdrop-blur-xl p-[var(--space-md)]">
        <h2 className="max-w-[10ch] text-center text-[length:var(--text-heading-1)] font-semibold uppercase text-[var(--color-accent-400)]">
          <WordReveal
            delay={0.3}
            delayperwords={0.1}
            text="Let's   Make  It  Happen "
          />
        </h2>
        <ContactForm />
      </div>
    </div>
  )
}
