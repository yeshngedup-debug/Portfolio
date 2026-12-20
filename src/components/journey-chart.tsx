'use client'

import Image from 'next/image'
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { journey, projects, type Chart } from '@/content'
import type { CrowdScene } from '@/lib/crowd-scene'
import { useScene } from '@/lib/use-scene'
import { settle, showWords, useGlide, useSteps } from '@/lib/use-steps'

// Everything is measured in hundredths of the drawing's width.
const STEP = 6.8 // from one mark to the next
const LARGE = 1.9 // how much bigger they are when there are few
const ROOM = 98

type Spot = { x: number; y: number }

/** Where every mark of a chart goes. Ours is always the first one, so it can be followed from event to event. */
function arrange({ groups }: Chart) {
  const total = groups.reduce((sum, group) => sum + group.count, 0)
  const size = total <= 12 ? LARGE : 1
  const step = STEP * size
  const across = Math.floor(ROOM / step)
  const others: Spot[] = []
  let ours: Spot = { x: 0, y: 0 }
  let y = 1
  const labels = groups.map(({ label, count, ours: mine }) => {
    const top = y
    y += 6
    for (let i = 0; i < count; i++) {
      const spot = { x: (i % across) * step, y: y + Math.floor(i / across) * step }
      if (i === mine) ours = spot
      else others.push(spot)
    }
    y += Math.ceil(count / across) * step + 4
    return { label, y: top }
  })
  return { spots: [ours, ...others], labels, size }
}

const CHARTS = journey.map((step) => (step.chart ? arrange(step.chart) : null))
const MOST = Math.max(...CHARTS.map((chart) => chart?.spots.length ?? 0))

/**
 * The events, with a mark for every team or person who took part. The marks are drawn in 3D
 * (crowd-scene.ts) over flat ones, which stay when there is no WebGL.
 * Scrolling to the next sends the same marks to new places.
 */
export default function JourneyChart({ children }: { children: ReactNode }) {
  const { root, step: picked, pinned, pick, show } = useSteps({ phone: '.journey li' })
  const step = journey[picked]!
  const chart = CHARTS[picked]
  const site = projects.find((project) => project.image)
  const crowd = useRef<CrowdScene>(null)
  const walked = useRef<number>(null)
  const stage = useScene<HTMLDivElement>(async (host, onLost) => {
    const { createCrowdScene } = await import('@/lib/crowd-scene')
    const charts = journey.map((one) => one.chart)
    const made = await createCrowdScene(host, charts, site!.image!.src, onLost)
    crowd.current = made
    made.walk(walked.current)
    return made
  }, picked)

  // on a wide screen the scrolling itself carries the blocks from one event to the next
  useGlide(root, pinned, (at) => {
    const place = settle(at, journey.length - 1)
    walked.current = place
    show(Math.round(place))
    showWords(root.current!.querySelectorAll<HTMLElement>('.journey li'), at, place)
    crowd.current?.walk(place)
  })
  useEffect(() => {
    if (pinned) return
    walked.current = null
    crowd.current?.walk(null)
    root.current?.querySelectorAll('.step-more').forEach((words) => words.removeAttribute('style'))
  }, [pinned, root])

  return (
    <div className="steps" ref={root} data-pinned={pinned} style={{ '--steps': journey.length } as CSSProperties}>
      {journey.map(({ title }, i) => (
        <i key={title} className="step-mark" style={{ '--i': i } as CSSProperties} aria-hidden="true" />
      ))}
      <div className="steps-view background-view">
        {children}
        <ol className="journey">
          {journey.map(({ when, title, text, href }, i) => (
            <li key={title} data-on={i === picked} data-done={i < picked}>
              <button type="button" aria-current={i === picked} onClick={() => pick(i)}>
                <small>{when}</small>
                <span>{title}</span>
              </button>
              <div className="step-more">
                <p>
                  {text}
                  {href && (
                    <>
                      {' '}
                      <a href={href} aria-label={`Read about it: ${title}`}>
                        Read about it
                      </a>
                    </>
                  )}
                </p>
              </div>
            </li>
          ))}
        </ol>
        {/* the words beside it say the same */}
        <div className="crowd" aria-hidden="true">
          <div className="crowd-stage" ref={stage} data-unit={step.chart?.unit} data-on={Boolean(chart)} style={{ '--size': chart?.size ?? 1 } as CSSProperties}>
            {Array.from({ length: MOST }, (_, i) => {
              // a mark that is not needed waits where it was last, out of sight
              const spot = chart?.spots[i]
              return <i key={i} data-on={Boolean(spot)} data-mine={i < (step.chart?.mine ?? 1)} style={{ '--x': spot?.x ?? (i % 14) * STEP, '--y': spot?.y ?? 34, '--n': i } as CSSProperties} />
            })}
            {chart?.labels.map(({ label, y }) => (
              <span key={`${picked}-${label}`} style={{ '--y': y } as CSSProperties}>
                {label}
              </span>
            ))}
            {!chart && site?.image && <Image src={site.image.src} alt="" fill sizes="(max-width: 760px) 100vw, 640px" />}
          </div>
          <p className="crowd-key" data-unit={step.chart?.unit}>
            {chart ? (
              <>
                <i /> {step.chart!.us}. {step.chart!.unit === 'team' ? 'Every block is a team.' : 'Every ball is a person.'}
              </>
            ) : (
              `${site?.name}, a website I made.`
            )}
          </p>
        </div>
      </div>
    </div>
  )
}
