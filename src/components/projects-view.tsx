'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { projects, type Project } from '@/content'
import { useCalm } from '@/lib/use-canvas'
import { useScene } from '@/lib/use-scene'
import { clamp, showWords, useGlide, useSteps } from '@/lib/use-steps'
import type { Shot, WallScene } from '@/lib/wall-scene'
import ProjectDialog from './project-dialog'

type View = { project: number; name: 'Computer' | 'Phone' | 'Name'; shot: Shot }

/** Everything the wall shows, in order: each site on a computer, then on a phone. */
const VIEWS = projects.flatMap(({ name, walk, phone, won }, project): View[] => {
  if (!walk) return [{ project, name: 'Name', shot: { shape: 'wide', name, won } }]
  const computer: View = { project, name: 'Computer', shot: { shape: 'wide', src: walk.src } }
  return phone ? [computer, { project, name: 'Phone', shot: { shape: 'tall', src: phone.src } }] : [computer]
})
const INSIDE = 0.52 // where in a project its computer turns into a phone
const TURN = 0.13 // how much scrolling a change takes, before and after its middle
/** Where one view changes into the next, counted in projects. */
const CHANGES = VIEWS.slice(1).map(({ project }, i) => (VIEWS[i]!.project === project ? project + INSIDE : project))
/** Where a view has arrived. */
const START = VIEWS.map((_, i) => (i ? CHANGES[i - 1]! + TURN + 0.02 : 0))

const passed = (at: number, change: number) => clamp((at - change + TURN) / (TURN * 2))
const sum = (numbers: number[]) => numbers.reduce((a, b) => a + b, 0)
const placeAt = (at: number) => sum(CHANGES.map((change) => passed(at, change)))
/** A site scrolls while nothing else happens to it. */
const readAt = (at: number) => VIEWS.map((_, i) => clamp((at - START[i]!) / ((CHANGES[i] ?? projects.length) - TURN - START[i]!)))

const BAR = 60 // --bar in globals.css
const UNDER = 430 // on a phone, a little below the wall, which stays on top

/**
 * My projects on one wall of 144 tiles. Scrolling scrolls through each real site, then turns the tiles
 * over to the next. A computer has 16 by 9 of them and a phone 9 by 16, so the same tiles make both.
 */
export default function ProjectsView() {
  const { root, pinned, narrow } = useSteps()
  const calm = useCalm()
  const led = pinned || narrow // by the scrolling
  const [view, setView] = useState(0)
  const [open, setOpen] = useState<Project | null>(null)
  const scene = useRef<WallScene>(null)
  const latest = useRef({ place: 0, read: [] as number[], view })
  const { project: current, shot } = VIEWS[view]!
  const project = projects[current]!

  const stage = useScene<HTMLDivElement>(async (host, onLost) => {
    const { createWallScene } = await import('@/lib/wall-scene')
    const press = () => {
      const pressed = projects[VIEWS[latest.current.view]!.project]!
      if (pressed.walk) setOpen(pressed)
    }
    const made = await createWallScene(host, VIEWS.map((one) => one.shot), press, onLost)
    scene.current = made
    made.go(latest.current.place, latest.current.read)
    return made
  })
  const put = (place: number, read: number[]) => {
    const next = Math.round(place)
    latest.current = { place, read, view: next }
    scene.current?.go(place, read)
    setView(next)
  }

  const marks = narrow ? '.wall-item' : '.step-mark'
  const line = narrow ? UNDER : BAR
  useGlide(
    root,
    led,
    (at) => {
      if (calm) put(Math.round(placeAt(at)), [])
      else put(placeAt(at), readAt(at))
      if (pinned) showWords(root.current!.querySelectorAll<HTMLElement>('.wall-item'), at, sum(projects.slice(1).map((_, i) => passed(at, i + 1))))
    },
    marks,
    line,
  )
  useEffect(() => {
    if (pinned) return
    root.current?.querySelectorAll('.wall-item, .wall-item .step-more').forEach((element) => element.removeAttribute('style'))
  }, [pinned, root])

  /** Shows a view, by scrolling to where it is when the scrolling leads. */
  const go = (next: number) => {
    if (!led) return put(next, [])
    const { top, height } = root.current!.querySelector(marks)!.getBoundingClientRect()
    window.scrollTo({ top: Math.ceil(window.scrollY + top + START[next]! * height - line), behavior: calm ? 'instant' : 'smooth' })
  }

  return (
    <div className="steps wall" ref={root} data-pinned={pinned} style={{ '--steps': projects.length } as CSSProperties}>
      {projects.map(({ slug }, i) => (
        <i key={slug} className="step-mark" style={{ '--i': i } as CSSProperties} aria-hidden="true" />
      ))}
      <div className="steps-view wall-view">
        <h1 className="page-title">Projects</h1>
        <div className="wall-show">
          <div className="wall-stage" ref={stage} data-open={Boolean(project.walk)}>
            {/* without WebGL */}
            <div className="wall-flat" data-shape={shot.shape}>
              {'src' in shot ? <Image src={shot.src} alt="" fill sizes="(max-width: 760px) 100vw, 900px" priority={view === 0} /> : <span>{shot.name}</span>}
            </div>
          </div>
          <div className="wall-switch" role="group" aria-label={`${project.name}, screen size`} data-on={Boolean(project.phone)}>
            {(['Computer', 'Phone'] as const).map((name) => (
              <button key={name} type="button" aria-pressed={VIEWS[view]!.name === name} onClick={() => go(VIEWS.findIndex((one) => one.project === current && one.name === name))}>
                {name}
              </button>
            ))}
          </div>
        </div>
        <ul className="wall-list">
          {projects.map((one, i) => (
            <li key={one.slug} className="wall-item" data-on={i === current}>
              <div className="wall-words">
                <h2>
                  <button type="button" aria-current={i === current ? 'true' : undefined} onClick={() => go(VIEWS.findIndex((other) => other.project === i))}>
                    {one.name}
                  </button>
                </h2>
                <div className="step-more">
                  <div>
                    <p className="wall-kind">
                      {one.category}, {one.year}
                    </p>
                    <p>{one.summary}</p>
                    {(one.href || one.walk) && (
                      <p className="wall-links">
                        {one.href && (
                          <a href={one.href}>
                            Visit site
                            <ArrowUpRight aria-hidden="true" />
                          </a>
                        )}
                        {one.walk && (
                          <button type="button" aria-haspopup="dialog" onClick={() => setOpen(one)}>
                            Look through it here
                          </button>
                        )}
                        {one.code && <a href={one.code}>See the code</a>}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      {open && <ProjectDialog project={open} onClose={() => setOpen(null)} />}
    </div>
  )
}
