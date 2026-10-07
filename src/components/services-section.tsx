'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef, useState } from 'react'
import CharReveal from './fx/char-reveal'
import MenuButton from './fx/menu-button'
import ServicesCards from './services-cards'
import WordReveal from './fx/word-reveal'

gsap.registerPlugin(ScrollTrigger)

/**
 * ServicesSection — the `R` component of the home-page chunk.
 *
 * Three stacked sticky cards. The floating menu button
 * appears once #Services hits "top -20%"; each card's
 * bottom offsets are hand-tuned per custom screen so the
 * cards unstick in sequence while scrolling.
 */
export default function ServicesSection() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: '#Services',
      start: 'top -20%',
      onEnter: () => setShow(true),
      onLeaveBack: () => setShow(false),
    })
    return () => {
      trigger.kill()
    }
  }, [])

  return (
    <section id="Services">
      <MenuButton show={show} />
      <div className="relative z-20 min-h-screen w-full overflow-x-clip">
        <section className="section-padding rounded-t-3xl bg-[var(--color-secondary-400)] text-[var(--color-text-bg)]">
          <div className="relative flex w-full flex-col gap-y-[var(--space-lg)] md:gap-y-[var(--space-2xl)]">
            <h2 className="cs2:text-[length:var(--text-h1)] section-heading col-span-6 max-w-[18ch] text-accent-400">
              <CharReveal text="What I Do /" delayPerChar={0.03} />
            </h2>
            <div className="flex grid-cols-12 gap-x-[var(--gap-fluid)] md:grid">
              <div className="col-span-7 flex flex-col gap-x-[var(--space-xl)] gap-y-[var(--space-2xs)] sm:flex-row md:col-start-6">
                <span className="flex h-full font-medium uppercase text-nowrap text-[var(--color-secondary-75)] text-[16px]">
                  (Services)
                </span>
                <div className="w-full max-w-[35ch] text-balance text-[length:var(--text-base-large)] font-medium leading-base text-[var(--color-secondary-50)]">
                  <WordReveal
                    delay={0.3}
                    delayperwords={0}
                    text="I build reliable backends, design clean databases, and craft original 2D assets and animations. I work with businesses and startups to turn ideas into products that actually work and scale."
                  />
                </div>
              </div>
            </div>
          </div>

          <ServicesCards />
        </section>
      </div>
    </section>
  )
}
