'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  forwardRef,
  useEffect,
  useRef,
  useState,
} from 'react'
import CharReveal from './fx/char-reveal'
import { useMotionAllowed } from './fx/reduced-motion'
import ScrambleText from './fx/scramble-text'
import WordReveal from './fx/word-reveal'

gsap.registerPlugin(ScrollTrigger)

type Project = {
  src: string
  muxid: string
  type: string
  name: string
  link: string
  blurDataUrl: string
}

/**
 * The works cards are hardcoded in the lost client chunk —
 * the DB seed only fed the static export's server render.
 * Note project three ("Phudro Goenpa") is the odd one out:
 * a live link and the heritage cover, while the two
 * placeholders point at "#" with the logo cover.
 */
const PROJECTS: Project[] = [
  {
    src: '/assets/images/logo.webp',
    muxid: '',
    type: 'Web Platform',
    name: 'LHAKGAY',
    link: '#',
    blurDataUrl: '/assets/images/logo.webp',
  },
  {
    src: '/assets/images/logo.webp',
    muxid: '',
    type: 'Web Platform',
    name: 'RIGPEL',
    link: '#',
    blurDataUrl: '/assets/images/logo.webp',
  },
  {
    src: '/assets/images/heritage.webp',
    muxid: '',
    type: 'Web Platform',
    name: 'Phudro Goenpa',
    link: 'https://heritage-r6p0.onrender.com/',
    blurDataUrl: '/assets/images/heritage.webp',
  },
  {
    src: '/assets/images/logo.webp',
    muxid: '',
    type: 'Coming Soon',
    name: 'Project 04',
    link: '#',
    blurDataUrl: '/assets/images/logo.webp',
  },
  {
    src: '/assets/images/logo.webp',
    muxid: '',
    type: 'Coming Soon',
    name: 'Project 05',
    link: '#',
    blurDataUrl: '/assets/images/logo.webp',
  },
]

const ProjectCard = forwardRef<
  HTMLDivElement,
  {
    index: number
    source: string
    muxid: string
    type: string
    name: string
    link: string
    blurDataUrl?: string
  }
>(function ProjectCard({ index, source, muxid, type, name, link }, ref) {
    return (
      <div ref={ref} className="@container " data-index={index}>
        <a href={link} target="_blank" rel="noopener noreferrer" aria-label={`Project: ${name} (${type})`}>
          <div className="custom-cursor-area relative mt-5 flex aspect-[16/9] items-center justify-center overflow-clip rounded-md bg-[var(--color-secondary-300)] p-[var(--space-md)] sm:p-[var(--space-lg)] xl:p-[var(--space-2xl)]">
            {/* Plain img: the chunk's card carries fetchPriority,
                which next/image does not forward. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={source}
              alt="Screenshot of the project"
              loading={index === 0 ? 'eager' : 'lazy'}
              fetchPriority={index === 0 ? 'high' : undefined}
              className="absolute h-full w-full object-cover object-center transition-opacity duration-700 ease-in-out"
            />
          </div>
          <div className="flex flex-col justify-between gap-y-[var(--space-sm)] pt-[var(--space-xs)] lg:flex-row">
            <div className="flex flex-col gap-y-[var(--space-3xs)]">
              <span className="font-mono text-var(--text-base-small) font-medium text-[var(--color-secondary-50)]">
                <ScrambleText text={type} delay={200} duration={600} />
              </span>
              <div className="w-fit text-[length:var(--text-heading-3)] font-semibold text-[var(--color-accent-400)]">
                <ScrambleText text={name} delay={200} duration={600} />
              </div>
            </div>
            <div className="flex items-end gap-x-[var(--space-3xs)] tracking-base text-[var(--color-secondary-50)]">
              <span className="tag">Development</span>
              <span className="tag border-[var(--color-secondary-50)] bg-[var(--color-secondary-50)] text-[var(--color-secondary-400)]">
                2025
              </span>
            </div>
          </div>
        </a>
      </div>
    )
  },
)

/**
 * WorksSection — the `U` component of the home-page chunk.
 *
 * A sticky index counter on the left (hidden below md) that
 * rolls to the active card; ScrollTriggers on each card's
 * container drive the index, guarded by the chunk's
 * "length mismatch" bail so the triggers are built once.
 */
export default function WorksSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const refs = useRef<HTMLDivElement[]>([])
  const motionAllowed = useMotionAllowed()

  const registerRef = (el: HTMLDivElement | null) => {
    if (el && !refs.current.includes(el)) refs.current.push(el)
  }

  useEffect(() => {
    if (refs.current.length !== PROJECTS.length) return
    const triggers = refs.current.map((el, i) =>
      ScrollTrigger.create({
        trigger: el,
        start: 'top +=20%',
        end: 'bottom top+=33%',
        onEnter: () => setActiveIndex(i),
        onEnterBack: () => setActiveIndex(i),
      }),
    )
    return () => {
      triggers.forEach((t) => t.kill())
      ScrollTrigger.refresh()
    }
    // The triggers are built once from the mounted card
    // containers; PROJECTS is a module constant.
  }, [])

  return (
    <section id="Works">
      <div className="section-padding bg-[var(--color-secondary-400)]">
        <div className="flex flex-col gap-y-[var(--space-lg)] md:gap-y-[var(--space-2xl)]">
          <h2 className="section-heading relative text-[var(--color-accent-400)]">
            <CharReveal text="SELECTED WORKS /" delayPerChar={0.03} />
          </h2>
          <div className="grid-gap flex grid-cols-12 sm:justify-end lg:grid">
            <div className="col-span-7 col-start-1 flex flex-col gap-x-[var(--space-xl)] gap-y-[var(--space-2xs)] sm:col-start-6 sm:flex-row">
              <span className="flex h-full font-medium uppercase text-nowrap text-[var(--color-secondary-75)]">
                (PROJECTS)
              </span>
              <div className="w-full max-w-[25ch] text-balance font-medium leading-base text-[var(--color-secondary-50)] text-[length:var(--text-base-large)]">
                <WordReveal
                  delay={0.7}
                  delayperwords={0.01}
                  text="Projects built for Mebar Labs and beyond — where solid systems, clean data, and polished visuals come together."
                />
              </div>
            </div>
          </div>
        </div>
        <div className="grid-gap grid grid-cols-12 pt-[var(--space-lg)]">
          <div className="sticky top-12 col-span-5 hidden h-fit w-full overflow-hidden text-[22vw] font-normal leading-[0.8] text-[var(--color-secondary-50)] md:flex">
            <span className="relative">0</span>
            <div className="relative ">
              <div
                className="absolute flex h-full w-fit flex-col transition-all duration-1000 ease-in-out"
                style={{
                  transform: `translateY(${-100 * activeIndex}%)`,
                  // Reduced motion: the index still tracks scroll (the
                  // ScrollTriggers above only set state), but the number
                  // snaps between values instead of sliding.
                  transition: motionAllowed ? undefined : 'none',
                }}
              >
                {PROJECTS.map((_, i) => (
                  <span key={i} className="inline-block">
                    {i + 1}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <aside className="relative col-span-12 flex flex-col gap-y-[var(--space-xl)] md:col-span-7 md:gap-y-[var(--space-2xl)]">
            {PROJECTS.map((project, i) => (
              <ProjectCard
                key={i}
                ref={registerRef}
                index={i}
                source={project.src}
                muxid={project.muxid}
                type={project.type}
                name={project.name}
                link={project.link}
                blurDataUrl={project.blurDataUrl}
              />
            ))}
          </aside>
        </div>
      </div>
    </section>
  )
}
