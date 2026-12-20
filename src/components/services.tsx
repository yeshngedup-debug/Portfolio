'use client'

import Link from 'next/link'
import { useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { services } from '@/content'
import { clamp, settle, showWords, useGlide, useSteps } from '@/lib/use-steps'
import CodeText from './code-text'
import InjectionDemo from './injection-demo'
import PageLayers, { type Layers } from './page-layers'
import RequestSteps from './request-steps'

/** Something to try for each service, by its title. One without is shown as text alone. */
const demo = (title: string, layers: RefObject<Layers | null>): ReactNode =>
  ({
    'UI/UX & Slides': <PageLayers ref={layers} />,
    Cybersecurity: <InjectionDemo />,
    'Backend & Databases': <RequestSteps />,
  })[title]

/** Soft at both ends. */
const ease = (value: number) => Math.floor(value) + (value % 1) ** 2 * (3 - 2 * (value % 1))

/** What I do. Scrolling walks through them, each shown at work beside the list. On a phone they simply follow each other. */
export default function Services() {
  const { root, step, back, pinned, narrow, pick, show } = useSteps()
  const layers = useRef<Layers>(null)
  const last = services.length - 1

  // everything follows the scrolling: the next picture comes up over the last, and the words make room
  useGlide(root, pinned, (at) => {
    const place = ease(settle(at, last))
    const steps = root.current!.querySelectorAll<HTMLElement>('.service')
    showWords(steps, at, place)
    show(Math.round(place))
    layers.current?.open(clamp((at + 0.45) / 0.8) * 100)
    steps.forEach((service, i) => {
      const away = i - place // above 0 it is still to come, below 0 it has been
      const picture = service.querySelector<HTMLElement>('.service-demo')!
      picture.style.transform = away >= 0 ? `translateY(${(away * 72).toFixed(3)}svh)` : `translateY(${(away * 18).toFixed(3)}svh) scale(${(1 + away * 0.08).toFixed(4)})`
      picture.style.opacity = away >= 0 ? '1' : clamp((1 + away) * 1.8).toFixed(3)
      picture.style.visibility = Math.abs(away) < 1 ? 'visible' : 'hidden'
    })
  })
  // with motion off, or in a low window, the style sheet takes over again
  useEffect(() => {
    if (!pinned) root.current?.querySelectorAll<HTMLElement>('.service-demo, .step-more').forEach((element) => element.removeAttribute('style'))
  }, [pinned, root])

  return (
    <section className="services" aria-labelledby="services">
      <div className="steps" ref={root} data-pinned={pinned} style={{ '--steps': services.length } as CSSProperties}>
        {services.map(({ title }, i) => (
          <i key={title} className="step-mark" style={{ '--i': i } as CSSProperties} aria-hidden="true" />
        ))}
        <div className="steps-view services-view" data-back={back}>
          <h2 id="services">
            <CodeText>What I do</CodeText>
          </h2>
          {services.map(({ title, pitch }, i) => (
            <div key={title} className="service" data-on={i === step} data-done={i < step}>
              <div>
                <h3>
                  {narrow ? (
                    title
                  ) : (
                    <button type="button" aria-expanded={i === step} onClick={() => pick(i)}>
                      {title}
                    </button>
                  )}
                </h3>
                <div className="step-more">
                  <div>
                    <p>{pitch}</p>
                    {/* opens the form with the first line already written */}
                    <Link className="text-link" href={`/contact?about=${encodeURIComponent(title)}`} aria-label={`Ask about this: ${title}`}>
                      Ask about this
                    </Link>
                  </div>
                </div>
              </div>
              <div className="service-demo">{demo(title, layers)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
