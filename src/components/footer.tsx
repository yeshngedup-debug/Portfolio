'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import LinkWithArrow from './fx/link-with-arrow'

const MENU = [
  { text: 'Home', href: '/' },
  { text: 'Services', href: '#Services' },
  { text: 'Works', href: '#Works' },
  { text: 'About', href: '#About' },
  { text: 'Contact', href: '#Contact' },
]

const SOCIALS = [
  { text: 'Linkedin', href: 'https://linkedin.com/in/yeshey-ngedup-644489414' },
  { text: 'Instagram', href: 'https://www.instagram.com/yeshey.ngedup/' },
  { text: 'Github', href: 'https://github.com/yeshngedup-debug' },
]

/**
 * Clock — the `k` component. Ticks every second in the
 * given timezone; the trailing tz abbreviation is
 * stripped from the string and re-appended after a
 * comma (so it renders "10:24:31, BTT").
 */
function Clock({
  timezone,
  shortName,
}: {
  timezone?: string
  shortName?: string
}) {
  const [time, setTime] = useState('')

  useEffect(() => {
    const update = () => {
      const now = new Date()
      const opts: Intl.DateTimeFormatOptions = {
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }
      if (timezone) opts.timeZone = timezone
      let str = now.toLocaleTimeString('en-US', opts)
      if (shortName) {
        str = str.replace(/\s([A-Z]{3,5}|GMT[+-]\d{1,2}(:\d{2})?)$/i, '')
      }
      setTime(str)
    }
    update()
    const interval = setInterval(update, 1000)
    return () => clearInterval(interval)
  }, [timezone, shortName])

  return time ? (
    <>
      {time}
      {shortName && `, ${shortName}`}
    </>
  ) : (
    <span className="font-mono font-medium uppercase tracking-[var(--tracking-mono)] text-[var(--color-secondary-100)]">
      Loading...
    </span>
  )
}

/**
 * Footer — module 9605 of the home-page chunk.
 *
 * Deliberately NOT a <footer> element: the client chunk
 * replaces the server-rendered <footer> with this bare
 * div on hydration, so the settled DOM has no footer
 * landmark. The scroll-to-top button is md+ only; its
 * two stacked arrows slide on hover.
 */
export default function Footer() {
  return (
    <>
      <div className="section-padding-equal relative flex flex-col items-center justify-center gap-y-[var(--space-xl)] py-[var(--space-lg)]">
        <div className="grid-gap grid w-full grid-cols-2 gap-y-[var(--space-md)] text-[length:var(--text-base)] md:grid-cols-12">
          <div className="flex flex-col md:col-span-6">
            <h3 className="mb-[var(--space-xs)] flex border-b-[1.5px] border-[var(--color-accent-500)] pb-[var(--space-2xs)] font-bold tracking-base text-[var(--color-secondary-300)]">
              Menu
            </h3>
            <ul className="flex flex-col gap-y-[var(--space-3xs)]">
              {MENU.map((item) => (
                <li key={item.href}>
                  {' '}
                  <LinkWithArrow
                    href={item.href}
                    className="flex w-fit leading-base text-[var(--color-secondary-100)] sm:leading-snug"
                  >
                    {item.text}
                  </LinkWithArrow>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col md:col-span-3">
            <h3 className="mb-[var(--space-xs)] flex border-b-[1.5px] border-[var(--color-accent-500)] pb-[var(--space-2xs)] font-bold tracking-base text-[var(--color-secondary-300)]">
              Socials
            </h3>
            <ul className="flex flex-col gap-y-[var(--space-3xs)]">
              {SOCIALS.map((item) => (
                <li key={item.href}>
                  {' '}
                  <LinkWithArrow
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-fit leading-base text-[var(--color-secondary-100)] sm:leading-snug"
                  >
                    {item.text}
                  </LinkWithArrow>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="grid-gap flex w-full items-end justify-between md:grid md:grid-cols-12">
          <span className="flex  font-[500] flex-col text-[length:var(--text-heading-3)]  leading-tight tracking-[var(--tracking-heading)] text-[var(--color-secondary-300)] sm:order-first sm:text-[length:var(--text-heading-3)] md:col-span-6" />
          <div className="flex flex-col text-[length:var(--text-base-small)] md:col-span-3">
            <span className="font-bold uppercase text-[var(--color-secondary-300)]">
              Local time
            </span>
            <span className="font-mono font-medium uppercase tracking-[var(--tracking-mono)] text-[var(--color-secondary-100)]">
              <Clock timezone="Asia/Thimphu" shortName="BTT" />
            </span>
          </div>
          <div className="hidden h-fit w-full justify-end md:col-span-3 md:flex">
            <div className="w-fit" style={{ transform: 'none' }}>
              {' '}
              <button
                aria-label="Scroll to top"
                className="group relative hidden w-fit flex-col items-center justify-center overflow-hidden rounded-full bg-[var(--color-accent-500)] p-[var(--space-lg)] duration-1000 ease-expo hover:scale-90 md:flex"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                <span className="absolute flex transition-all duration-500 ease-in-out-cubic group-hover:-translate-y-20">
                  <Image
                    alt="Scroll to top arrow"
                    loading="lazy"
                    width={26}
                    height={28}
                    decoding="async"
                    src="/assets/icons/arrow.svg"
                  />
                </span>
                <span className="absolute flex translate-y-20 transition-all duration-500 ease-in-out-cubic group-hover:translate-y-0">
                  <Image
                    alt="Scroll to top arrow"
                    loading="lazy"
                    width={26}
                    height={28}
                    decoding="async"
                    src="/assets/icons/arrow.svg"
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
