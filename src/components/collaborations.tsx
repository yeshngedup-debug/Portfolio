'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { person, type Collaboration } from '@/content'
import type { PeopleScene } from '@/lib/people-scene'
import type { RackScene } from '@/lib/rack-scene'
import { useScene } from '@/lib/use-scene'
import { clamp, settle, useGlide, useSteps } from '@/lib/use-steps'
import { LION } from './logo'

const SOON = 'Coming soon'
/** The cloth, what is printed on it, and the wall behind it. Never saffron: that is me. */
const COLOURS = [
  { pass: '#222225', ink: '#f3ece0', wall: '#dad5ca' },
  { pass: '#c2452a', ink: '#fff1e0', wall: '#efcdbd' },
  { pass: '#1f5a4e', ink: '#f4ead2', wall: '#bdd5ca' },
  { pass: '#2b5ea8', ink: '#eef4ff', wall: '#c2d5ec' },
  { pass: '#5f4296', ink: '#f1eaff', wall: '#d6caea' },
]
const BLANK = { pass: '#f1efea', ink: '#77736b', wall: '#d9d9d6' }
const colours = (i: number, count: number) => {
  const { pass, ink, wall } = i < count ? COLOURS[i % COLOURS.length]! : BLANK
  return { '--pass': pass, '--pass-ink': ink, '--wall': wall } as CSSProperties
}
const CUTS = ['hoodie', 'tee', 'sweater'] as const

const plain = (name: string) => name.replace(' (leader)', '')

/** Without WebGL the rack shows these. */
const FlatShirt = () => (
  <svg viewBox="0 0 130 150" aria-hidden="true">
    <path fill="var(--pass)" d="M48 8 22 20 4 58l20 10 6-13v89h70V55l6 13 20-10-18-38L82 8c-6 12-28 12-34 0Z" />
    <path transform="translate(43 40) scale(.086)" fill="var(--pass-ink)" fillRule="evenodd" d={LION} />
  </svg>
)

/** The tag on a garment: who, when and what. */
function Tag({ item }: { item?: Collaboration }) {
  if (!item) return <b>{SOON}</b>
  const { event, group, when, place, summary, people, photo } = item
  return (
    <>
      <b>{event}</b>
      <small>{[group, when, place].filter(Boolean).join(' / ')}</small>
      {photo && (
        <span className="rack-photo">
          <Image src={photo.src} alt={photo.alt} fill sizes="330px" />
        </span>
      )}
      {summary && <p>{summary}</p>}
      {people.length > 0 && <p className="rack-with">With {people.map(plain).join(', ')}</p>}
    </>
  )
}

/** Without WebGL: me, and a circle for everyone in the chosen team. */
const FlatTeam = ({ item }: { item?: Collaboration }) => (
  <ul className="team-flat" aria-hidden="true">
    <li>
      <svg viewBox="0 0 512 512">
        <path d={LION} fill="currentColor" fillRule="evenodd" />
      </svg>
    </li>
    {item?.people.map((name) => (
      <li key={name}>{plain(name)}</li>
    ))}
  </ul>
)

/**
 * One room: what it was and who was there on the left, a rack with a garment for each group or event on
 * the right. On a wide screen scrolling walks through them: the next garment comes to the front and its
 * team rolls up. On a phone the rack stays on top while they scroll past under it. Pointing at another
 * garment shows its tag, and pressing it goes there; pressing the one in front turns it round.
 */
export default function Collaborations({ items }: { items: Collaboration[] }) {
  const { root, step: current, pinned, narrow, pick, show } = useSteps({ phone: '.room-text article' })
  const [shown, setShown] = useState<number | null>(null) // the garment being pointed at; the last is the blank one
  const [turned, setTurned] = useState<number | null>(null) // the garment that was turned round
  const back = turned === current
  const turn = () => setTurned(back ? null : current)
  const out = shown ?? current
  const peek = shown !== null && shown !== current
  const last = items.length - 1
  const walked = useRef<number>(null)
  const people = useRef<PeopleScene>(null)
  const rail = useRef<RackScene>(null)
  const go = (i: number) => {
    setShown(null)
    if (i === current) return turn()
    setTurned(null)
    pick(i)
  }
  const latest = useRef(go)
  useEffect(() => {
    latest.current = go
  })

  const stage = useScene<HTMLDivElement>(async (host, onLost) => {
    const { createPeopleScene } = await import('@/lib/people-scene')
    const groups = items.map(({ event, group }) => group ?? event)
    const names = [...new Set(groups)]
    const teams = names.map((name) => ({ name, people: items[groups.indexOf(name)]!.people }))
    const meetings = items.map((_, i) => {
      const { pass, ink } = COLOURS[i % COLOURS.length]!
      return { team: names.indexOf(groups[i]!), colour: pass, ink }
    })
    const made = await createPeopleScene(host, teams, meetings, (i) => latest.current(i), onLost)
    people.current = made
    made.walk(walked.current)
    return made
  }, current)
  const rack = useScene<HTMLDivElement>(async (host, onLost) => {
    const { createRackScene } = await import('@/lib/rack-scene')
    const garments = items.map(({ event, result, people }, i) => {
      const { pass, ink } = COLOURS[i % COLOURS.length]!
      return { name: event, colour: pass, ink, cut: CUTS[i % CUTS.length]!, back: result ? { result, names: [person.name, ...people.map(plain)] } : undefined }
    })
    const made = await createRackScene(host, [...garments, { name: SOON, colour: BLANK.pass, ink: BLANK.ink, cut: 'tee' }], onLost)
    rail.current = made
    made.walk(walked.current)
    return made
  }, out)

  useGlide(root, pinned, (at) => {
    const place = settle(at, last)
    walked.current = place
    show(Math.round(place))
    root.current!.querySelectorAll<HTMLElement>('.room-text article').forEach((article, i) => {
      const away = i - place
      article.style.opacity = clamp(1 - (Math.abs(away) - 0.1) * 2.4).toFixed(3)
      article.style.transform = `translateY(${(away * 90).toFixed(1)}px)`
    })
    root.current!.querySelectorAll<HTMLElement>('.rack-stage li').forEach((garment, i) => garment.style.setProperty('--near', clamp(1 - Math.abs(i - place)).toFixed(4)))
    root.current!.querySelector<HTMLElement>('.rack-stage')!.style.setProperty('--at', place.toFixed(4))
    people.current?.walk(place)
    rail.current?.walk(place)
  })
  // the pointer comes before the scrolling
  useEffect(() => rail.current?.point(shown), [shown])
  useEffect(() => rail.current?.turn(back ? current : null), [back, current])
  useEffect(() => {
    if (pinned) return
    walked.current = null
    people.current?.walk(null)
    rail.current?.walk(null)
    root.current?.querySelector<HTMLElement>('.rack-stage')?.style.removeProperty('--at')
    root.current?.querySelectorAll('.room-text article').forEach((article) => article.removeAttribute('style'))
  }, [pinned, root])

  return (
    <div className="steps collabs" ref={root} data-pinned={pinned} style={{ '--steps': items.length } as CSSProperties}>
      {items.map(({ event }, i) => (
        <i key={event} className="step-mark" style={{ '--i': i } as CSSProperties} aria-hidden="true" />
      ))}
      <div className="steps-view">
        <div className="room" style={colours(out, items.length)}>
          <section className="room-text" aria-label="Who I work with" aria-live={narrow ? 'off' : 'polite'}>
            {items.map(({ event, group, when, place, role, summary, people: crew, href }, i) => (
              <article key={event} data-on={i === current}>
                <div className="hold">
                  <h2>{event}</h2>
                  <p className="room-when">{[group, when, place].filter(Boolean).join(', ')}</p>
                  {summary && <p>{summary}</p>}
                  <p className="room-who">
                    {role && `${role}, with `}
                    {!role && 'With '}
                    {crew.map((name) => (name === plain(name) ? name : `${plain(name)} (leader)`)).join(', ')}.
                  </p>
                  {href && (
                    <a href={href}>
                      Read about it
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </section>
          <div className="room-turn">
            <button type="button" aria-label="The one before" disabled={current === 0} onClick={() => go(current - 1)}>
              <ArrowLeft size={20} aria-hidden="true" />
            </button>
            <button type="button" aria-label="The next one" disabled={current === last} onClick={() => go(current + 1)}>
              <ArrowRight size={20} aria-hidden="true" />
            </button>
            <span>
              {current + 1} of {items.length}
            </span>
          </div>
          <div className="team-net" ref={stage}>
            <FlatTeam item={items[current]} />
          </div>
          <section className="rack" aria-label="Groups and events">
            <div className="rack-stage" ref={rack} style={{ '--out': out, '--last': items.length } as CSSProperties}>
              <ul data-peek={peek} onPointerLeave={(event) => event.pointerType === 'mouse' && setShown(null)}>
                {[...items, null].map((entry, i) => {
                  const box = {
                    'data-out': i === out,
                    style: colours(i, items.length),
                    // a finger has no hover: its tap is a click
                    onPointerEnter: (event: PointerEvent) => event.pointerType === 'mouse' && setShown(i),
                  }
                  return entry ? (
                    <li key={entry.event} {...box}>
                      <button
                        type="button"
                        aria-pressed={i === current}
                        aria-label={[entry.event, entry.group, entry.when].filter(Boolean).join(', ')}
                        aria-describedby={peek && i === out ? 'rack-tag' : undefined}
                        onClick={() => go(i)}
                        onFocus={(event) => event.currentTarget.matches(':focus-visible') && setShown(i)}
                        onBlur={() => setShown(null)}
                      >
                        <FlatShirt />
                      </button>
                    </li>
                  ) : (
                    // one blank garment, for what comes next
                    <li key="soon" {...box}>
                      <FlatShirt />
                    </li>
                  )
                })}
              </ul>
              {!peek && (
                <button type="button" className="rack-turn" aria-pressed={back} onClick={turn}>
                  Turn it round
                </button>
              )}
              {/* the one in front is told about on the left, so only the others need a tag */}
              {peek && (
                <div className="rack-tag" id="rack-tag" role="tooltip" key={out}>
                  <Tag item={items[out]} />
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
