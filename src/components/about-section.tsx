'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import { useLayoutEffect, useRef } from 'react'
import CharReveal from './fx/char-reveal'
import LinkWithArrow from './fx/link-with-arrow'
import { useMotionAllowed } from './fx/reduced-motion'
import ScrambleText from './fx/scramble-text'
import WordReveal from './fx/word-reveal'

gsap.registerPlugin(ScrollTrigger)

const SKILL_GROUPS = {
  Languages: ['Golang', 'JavaScript', 'Python', 'Node.js', 'SQL'],
  Databases: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase'],
  'Tools & Other': ['Nest.js', 'Supabase', 'Docker', 'Git', 'Cisco Packet Tracer'],
}

/**
 * SkillsGrid — the `_` component. A self-contained three
 * column grid that lives inside the about section's
 * heading column; the group headings are md+ only and
 * each skill scrambles in through ScrambleText.
 */
function SkillsGrid() {
  return (
    <section className="self-start md:px-6 py-5 c370:px-3 px-0 bg-[var(--color-secondary-400)] text-[var(--color-accent-400)] w-full">
      <div className="max-w-6xl mx-auto">
        <h2 className="md:text-[length:var(--text-h1-alt)] text-[length:var(--text-menu)] font-bold mb-8 text-center">
          Skills
        </h2>
        <div className="grid grid-cols-3 md:grid-cols-3 c343:gap-1 gap-0 md:gap-5 md:p-5 c370:p-1 p-0">
          {Object.entries(SKILL_GROUPS).map(([group, skills]) => (
            <div
              key={group}
              className=" c370:p-2 p-0  rounded-2xl shadow-md  hover:shadow-lg transition self-start"
            >
              <h3 className="hidden md:flex text-xl font-semibold mb-4">
                {group}
              </h3>
              <ul className="space-y-3  md:text-base">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex relative items-start gap-2  text-[var(--color-secondary-50)] c343:text-[length:var(--text-base)] text-[length:var(--text-skill)]"
                  >
                    <LinkWithArrow>
                      {' '}
                      <ScrambleText text={skill} delay={400} />
                    </LinkWithArrow>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/**
 * AboutSection — the `G` component of the home-page chunk.
 *
 * The whole content block scrubs (scale 0.95 / y -100)
 * between "top -10%" and "bottom 30%" of its own
 * scroll position. The skills grid sits in the heading
 * column (order flips at md); the logo mark and the
 * biography text fill the row below.
 */
export default function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const motionAllowed = useMotionAllowed()

  useLayoutEffect(() => {
    if (!motionAllowed) return
    const ctx = gsap.context(() => {
      gsap.to(contentRef.current, {
        scale: 0.95,
        y: -100,
        ease: 'none',
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top -10%',
          end: 'bottom 30%',
          scrub: true,
        },
      })
    }, containerRef)
    return () => ctx.revert()
  }, [motionAllowed])

  return (
    <section id="About" className="mt-[-2vh]">
      <div ref={containerRef} className="z-[999999] relative">
        <div
          ref={contentRef}
          className="section-padding sm:pb-[10em] pb-[5em] flex flex-col gap-y-[var(--space-lg)] rounded-b-3xl bg-[var(--color-secondary-400)] lg:gap-y-[var(--space-2xl)] md:pt-[15vh]"
        >
          <div className="custom-grid">
            <h2 className="section-heading cs5:text-[length:var(--text-h1-display)] text-[length:var(--text-menu)] relative z-30 flex w-full flex-col col-span-full leading-none text-[var(--color-accent-400)] mix-blend-exclusion lg:col-span-8 lg:col-end-7 mt-[1em] mb-[1em] order-2 md:order-1">
              <span>
                <CharReveal text="BACKEND" delay={0} />
              </span>
              <span>
                <CharReveal text="DATABASE" delay={0.3} />
              </span>
              <span>
                <CharReveal text="CREATOR/" delay={0.6} />
              </span>
            </h2>
            <div className="relative z-0 lg:col-span-6 col-span-full flex  w-full items-center overflow-clip rounded-md  md:items-end order-1 md:order-2">
              <SkillsGrid />
            </div>
          </div>
          <div className="custom-grid col-span-full gap-y-[var(--space-lg)] lg:gap-y-[var(--space-2xl)]">
            <div
              className="pointer-events-none max-h-[30rem] relative z-0 col-span-3 flex aspect-square w-full items-center overflow-clip rounded-md md:items-end"
              style={{ alignSelf: 'start' }}
            >
              <Image
                src="/assets/images/logo.webp"
                priority
                unoptimized
                alt="Yeshey Ngedup logo mark"
                width={1536}
                height={1536}
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="col-span-7 col-start-6 flex flex-col gap-y-[var(--space-xl)] lg:gap-y-[var(--space-2xl)]">
              <div className="relative w-full max-w-[39ch] text-balance text-[length:var(--text-heading-4)] font-medium leading-snug text-[var(--color-accent-400)]">
                <WordReveal
                  delayperwords={0}
                  delay={0.5}
                  text="I'm a computer science student driven by a passion for building reliable backends, designing clean databases, and creating original 2D assets that bring products to life."
                />
              </div>
              <div className="flex flex-col gap-x-[var(--space-xl)] gap-y-[var(--space-sm)] lg:flex-row">
                <span className="flex h-fit overflow-clip font-mono tracking-[var(--tracking-mono)]">
                  <span className="flex h-full font-medium uppercase text-nowrap text-[var(--color-secondary-50)]">
                    <CharReveal delayPerChar={0} text="(About Me)" />
                  </span>
                </span>
                <div className="flex w-full gap-y-4 max-w-[38ch] flex-col text-balance text-[length:var(--text-base)] font-medium leading-base text-[var(--color-secondary-50)]">
                  <WordReveal
                    text="I'm a computer science student passionate about backend architecture and database design. I build reliable APIs, model data cleanly, and create original 2D assets and animations that make products feel polished. "
                    delayperwords={0}
                    delay={0.5}
                  />
                  <WordReveal
                    text="Beyond coursework, I prototype ideas for Mebar Labs and compete in national hackathons. I care about the details that matter — clean schemas, thoughtful transitions, and products that hold up in the real world. Build the thing, make it work, make it feel good."
                    delayperwords={0}
                    delay={0.5}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
