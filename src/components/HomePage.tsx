'use client'

import { useRef } from 'react'
import AboutSection from './about-section'
import CloserSection from './closer-section'
import Hero from './hero'
import ServicesSection from './services-section'
import WorksSection from './works-section'

/**
 * HomePage — the `K` component of the home-page chunk.
 *
 * The skip link, the hero, and the #main wrapper that
 * holds the four sections. The #main div doubles as
 * the hero scrub's scroll trigger, so the ref lives
 * here and is handed down to the hero.
 */
export default function HomePage() {
  const mainRef = useRef<HTMLDivElement>(null)

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Hero mainRef={mainRef} />
      <div
        id="main"
        role="main"
        className="relative z-[10] min-h-screen w-full overflow-x-clip"
        ref={mainRef}
      >
        <ServicesSection />
        <WorksSection />
        <AboutSection />
        <CloserSection />
      </div>
    </>
  )
}
