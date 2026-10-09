'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import { useEffect, useRef, useSyncExternalStore } from 'react'
import ArrowButton from './fx/arrow-button'
import CharReveal from './fx/char-reveal'
import Link from 'next/link'
import { useMotionAllowed } from './fx/reduced-motion'
import RisingLines from './fx/RisingLines'
import WordReveal from './fx/word-reveal'

gsap.registerPlugin(ScrollTrigger)

/** The chunk's availability stamp: short month + "'" + 2-digit year. */
const availabilityStamp = () => {
  const now = new Date()
  return `${now.toLocaleString('en-US', { month: 'short' })}'${now
    .getFullYear()
    .toString()
    .slice(-2)}`
}
const noopSubscribe = () => () => {}

/**
 * Hero — the `K` hero block of the home-page chunk.
 *
 * The top-level hero section (negative 100svh margin so
 * #main sits exactly one viewport down). A scrub
 * transform (scale 0.95 / y 42 / opacity 0) is driven
 * by the #main div's scroll progress; the logo clip,
 * arrow, and CTA reveal via timed gsap tweens on
 * mount. The availability date is pinned to the
 * export's build date ("Feb'26") — computing it at
 * render time would drift from the captured baseline.
 */
export default function Hero({
  mainRef,
}: {
  mainRef: React.RefObject<HTMLElement | null>
}) {
  const heroInner = useRef<HTMLDivElement>(null)
  const logoClip = useRef<HTMLDivElement>(null)
  const arrowSpan = useRef<HTMLSpanElement>(null)
  const ctaDiv = useRef<HTMLDivElement>(null)
  // Live date, as the chunk renders it. The server snapshot is a
  // constant (it is also what hydration renders), so a static
  // prerender never mismatches; the client stamp follows at once.
  const availability = useSyncExternalStore(
    noopSubscribe,
    availabilityStamp,
    () => '',
  )
  // Client-only (server snapshot false), like the inline script.
  const motionAllowed = useMotionAllowed()

  // useEffect, not useLayoutEffect: #main is a later sibling,
  // so its ref is only attached once the whole commit's
  // layout phase has finished. In the chunk the refs and
  // this effect shared one component, so the order held.
  useEffect(() => {
    if (!motionAllowed) return
    if (!mainRef.current || !heroInner.current) return
    const ctx = gsap.context(() => {
      gsap.to(heroInner.current, {
        scale: 0.95,
        y: 42,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: mainRef.current,
          start: 'top 100%',
          end: 'top 40%',
          scrub: true,
        },
      })
    }, mainRef)
    return () => ctx.revert()
  }, [mainRef, motionAllowed])

  useEffect(() => {
    const logo = logoClip.current
    const arrow = arrowSpan.current
    const cta = ctaDiv.current
    if (!motionAllowed) {
      // Reduced motion: no tweens — show the settled state at once.
      if (logo) {
        logo.style.clipPath = 'inset(0% 0% 0% 0%)'
        logo.style.scale = '1'
        logo.style.opacity = '1'
      }
      if (arrow) arrow.style.opacity = '1'
      if (cta) {
        cta.style.opacity = '1'
        cta.style.transform = 'none'
      }
      return
    }
    gsap.to(logo, {
      clipPath: 'inset(0% 0% 0% 0%)',
      scale: 1,
      opacity: 1,
      duration: 1.8,
      delay: 1.2,
      ease: 'power3.out',
    })
    gsap.to(arrow, {
      opacity: 1,
      duration: 2,
      delay: 1.1,
      ease: 'power3.out',
    })
    gsap.to(cta, {
      opacity: 1,
      duration: 1.2,
      translateY: 0,
      delay: 1.3,
      ease: 'power3.out',
    })
  }, [motionAllowed])

  return (
    <section className="mb-[-100svh] py-0 ">
      {/* The export's inline script mounts this client-side only,
          and bails out entirely under prefers-reduced-motion. */}
      {motionAllowed && (
        <RisingLines
          id="rising-lines-wrap"
          ariaHidden
          canvasId="rising-lines"
        />
      )}
      <div
        ref={heroInner}
        className="section-padding-equal sticky top-0 flex h-svh items-center md:items-end"
      >
        <div className="relative flex w-full flex-col md:gap-y-[var(--space-lg)] ">
          <h1 className="text-[length:var(--text-h1)] overflow-clip">
            <span
              className="hidden flex-col text-[length:var(--text-heading-display)] font-semibold uppercase leading-[80%] tracking-[var(--tracking-heading)] text-[var(--color-secondary-400)] md:flex"
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                gap: '0.3em',
                justifyContent: 'center',
              }}
            >
              <CharReveal text="YESHEY" delay={0} />
              <CharReveal text="NGEDUP" delay={0.3} />
            </span>
            <span
              className="flex flex-col text-[length:var(--text-heading-display)] font-semibold uppercase leading-[80%] tracking-[var(--tracking-heading)] text-[var(--color-secondary-400)] md:hidden"
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                gap: '0.3em',
                justifyContent: 'center',
              }}
            >
              <CharReveal text="YESHEY" delay={0} />
              <CharReveal text="NGEDUP" delay={0.3} />
            </span>
          </h1>
          <div className="relative grid w-full grid-cols-12 justify-between gap-x-[var(--gap-fluid)] gap-y-[var(--space-md)]">
            <div className="col-span-12 flex flex-col justify-between gap-y-[var(--space-2xl)] pt-[var(--space-sm)] md:col-span-4 md:gap-y-[var(--space-md)]">
              <div className="grid-gap flex flex-col gap-[var(--space-md)] md:gap-y-[var(--space-xl)]">
                <div className="hidden overflow-clip md:block">
                  <span className="block" ref={arrowSpan} style={{ opacity: 0 }}>
                    <svg
                      stroke="currentColor"
                      fill="none"
                      strokeWidth={1.25}
                      viewBox="6 6 12 12"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="m-0 size-4 p-0 md:size-6"
                      style={{ color: '#8C8C73' }}
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <line x1="7" y1="7" x2="17" y2="17" />
                      <polyline points="17 7 17 17 7 17" />
                    </svg>
                  </span>
                </div>
                <div className="flex flex-col gap-y-[var(--space-sm)] md:gap-y-[var(--space-md)]">
                  <div className="w-full max-w-[32ch] text-balance text-[length:var(--text-base)] font-medium leading-snug text-[var(--color-secondary-100)] xl:text-[length:var(--text-base-large)] 3xl:text-[length:var(--text-heading-body)]">
                    <WordReveal
                      className="break-words"
                      text="Computer Science student focused on backend architecture, database design, and 2D asset creation & animation."
                      delayperwords={0}
                      delay={1.3}
                    />
                  </div>
                  <div className="overflow-clip">
                    <div
                      className=""
                      ref={ctaDiv}
                      style={{ opacity: 0, transform: 'translateY(100px)' }}
                    >
                      {/* Plain next/link, as in the chunk. The label
                          mirrors the export's a11y script, which names
                          the link for screen readers. */}
                      <Link href="#Contact" aria-label="Contact">
                        <ArrowButton text="CONTACT ↗" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-span-4 flex flex-col items-start md:items-center">
              <div className="flex h-fit w-fit flex-col items-center justify-center gap-y-[var(--space-2xs)] overflow-hidden rounded-md">
                <div
                  ref={logoClip}
                  className="pointer-events-none h-[15vh] max-w-lg rounded-lg md:h-[50vh]"
                  style={{
                    clipPath: 'inset(0 0 100% 0)',
                    opacity: 0,
                    scale: 1.3,
                  }}
                >
                  <Image
                    src="/assets/logos/logo-black.svg"
                    alt="Yeshey Ngedup logo mark, black on transparent"
                    width={1536}
                    height={2040}
                    priority
                    className="h-full w-full object-cover object-center grayscale"
                  />
                </div>
              </div>
            </div>
            <div className="end-1 col-span-8 flex w-full flex-col items-end justify-end md:col-span-4">
              <div className="overflow-clip">
                <span className="block max-w-[15ch] text-right font-mono text-[length:var(--text-base-small)] font-medium uppercase leading-snug tracking-[var(--tracking-mono)] text-[--color-secondary-100] md:max-w-max 3xl:text-[length:var(--text-base)]">
                  <WordReveal
                    text="Available for work"
                    delay={1.3}
                    delayperwords={0.01}
                  />
                </span>
              </div>
              <div className="overflow-clip">
                <span className="block text-[length:var(--text-heading-2)] font-semibold uppercase leading-none tracking-[var(--tracking-heading)] text-[var(--color-secondary-300)] sm:text-[length:var(--text-heading-1--alt)] 3xl:text-[length:var(--text-heading-1)]">
                  <WordReveal
                    text={availability}
                    delay={1.3}
                    delayperwords={0.01}
                  />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="h-svh" />
    </section>
  )
}
