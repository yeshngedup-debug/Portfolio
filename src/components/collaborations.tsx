'use client'

import Image from 'next/image'
import { useCallback, useRef, useState, type CSSProperties } from 'react'
import { ArrowUpRight, Ticket, Users } from 'lucide-react'
import { person, type Collaboration } from '@/content'
import { useCalm, useCanvas, type Frame } from '@/lib/use-canvas'
import { useScene } from '@/lib/use-scene'
import Logo, { LION } from './logo'

const SOON = 'Coming soon'
const COLOURS = [
  { pass: '#f2b84b', ink: '#1c1408' },
  { pass: '#b4472b', ink: '#fff1e0' },
  { pass: '#23524a', ink: '#f4ead2' },
  { pass: '#b9cfe6', ink: '#14284a' },
  { pass: '#5f4b85', ink: '#f1eaff' },
]
const FULL = Math.PI * 2

/** The flat version, for browsers without WebGL: the lion, a point for each group, and its people around that. */
function Network({ items, current }: { items: Collaboration[]; current: number }) {
  const lion = useRef<Path2D>(null)
  const turn = useRef<number>(null)

  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, { w, h, t, dt, font }: Frame) => {
      lion.current ??= new Path2D(LION)
      const cx = w / 2
      const cy = h / 2
      const reach = Math.min(w * 0.3, h * 0.31)
      const slot = FULL / Math.max(items.length, 2)

      // the chosen group swings round to the right, the shorter way
      const goal = -current * slot - 0.35
      turn.current ??= goal
      const left = Math.atan2(Math.sin(goal - turn.current), Math.cos(goal - turn.current))
      turn.current += dt ? left * Math.min(1, dt * 3) : left

      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.lineWidth = 1
      ctx.strokeStyle = 'rgb(255 255 255 / .1)'
      for (const ring of [0.45, 1, 1.5]) {
        ctx.beginPath()
        ctx.arc(cx, cy, reach * ring, 0, FULL)
        ctx.stroke()
      }

      items.forEach((item, i) => {
        const on = i === current
        const colour = on ? '#f2b84b' : '#ffffff'
        const angle = turn.current! + i * slot + (dt ? Math.sin(t * 0.5 + i * 2) * 0.06 : 0)
        const x = cx + Math.cos(angle) * reach * 1.1
        const y = cy + Math.sin(angle) * reach

        ctx.globalAlpha = on ? 0.9 : 0.3
        ctx.strokeStyle = ctx.fillStyle = colour
        ctx.beginPath()
        ctx.moveTo(cx, cy)
        ctx.lineTo(x, y)
        ctx.stroke()

        // work going back and forth between the two
        if (dt && on) {
          for (const start of [0, 0.5]) {
            const along = (t * 0.35 + start) % 1
            const p = start ? 1 - along : along
            ctx.beginPath()
            ctx.arc(cx + (x - cx) * p, cy + (y - cy) * p, 2.2, 0, FULL)
            ctx.fill()
          }
        }

        item.people.forEach((_, j) => {
          const around = angle + (j / item.people.length) * FULL + 0.6 + (dt ? t * 0.12 : 0)
          const px = x + Math.cos(around) * 44
          const py = y + Math.sin(around) * 44
          ctx.globalAlpha = on ? 0.6 : 0.25
          ctx.beginPath()
          ctx.moveTo(x, y)
          ctx.lineTo(px, py)
          ctx.stroke()
          ctx.globalAlpha = on ? 1 : 0.5
          ctx.beginPath()
          ctx.arc(px, py, 4, 0, FULL)
          ctx.fill()
        })

        ctx.globalAlpha = 1
        ctx.fillStyle = colour
        ctx.beginPath()
        ctx.arc(x, y, on ? 9 : 6, 0, FULL)
        ctx.fill()
        // on a phone there is only room for one name
        if (!on && w < 520) return
        ctx.globalAlpha = on ? 1 : 0.65
        ctx.font = `500 12px ${font}`
        const half = ctx.measureText(item.event).width / 2 + 10
        ctx.fillText(item.event, Math.max(half, Math.min(w - half, x)), y + (item.people.length ? 66 : 26))
      })

      ctx.globalAlpha = 1
      ctx.fillStyle = '#151515'
      ctx.beginPath()
      ctx.arc(cx, cy, 38, 0, FULL)
      ctx.fill()
      ctx.strokeStyle = 'rgb(255 255 255 / .35)'
      ctx.stroke()
      ctx.save()
      ctx.translate(cx - 25, cy - 25)
      ctx.scale(50 / 512, 50 / 512)
      ctx.fillStyle = '#ffffff'
      ctx.fill(lion.current, 'evenodd')
      ctx.restore()
    },
    [items, current],
  )
  const canvas = useCanvas(draw, 40)

  return <canvas ref={canvas} aria-hidden="true" />
}

export default function Collaborations({ items }: { items: Collaboration[] }) {
  const [current, setCurrent] = useState(0)
  const calm = useCalm()
  const info = useRef<HTMLDivElement>(null)
  const item = items[current]
  const stage = useScene<HTMLDivElement>(async (host, onLost) => {
    const { createTeamScene } = await import('@/lib/team-scene')
    const stages = items.map(({ event, people, art = 'flag' }, i) => ({ name: event, people, art, colour: COLOURS[i % COLOURS.length]!.pass }))
    return createTeamScene(host, stages, setCurrent, onLost)
  }, current)

  const choose = (i: number) => {
    setCurrent(i)
    // on a phone the details can be above the screen
    info.current?.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' })
  }

  return (
    <div className="collabs">
      <section className="card team rise" aria-labelledby="team-title">
        <h2 className="card-label" id="team-title">
          <Users aria-hidden="true" strokeWidth={1.5} />
          Who I work with
        </h2>
        <div className="team-net" ref={stage}>
          <Network items={items} current={current} />
        </div>
        {item ? (
          <div className="team-info" ref={info} aria-live="polite">
            <div key={item.event}>
              <h3>{item.event}</h3>
              {item.summary && <p>{item.summary}</p>}
              <dl>
                {[
                  ['Group', item.group],
                  ['With', item.people.join(', ')],
                  ['My part', item.role],
                  ['Where and when', [item.place, item.when].filter(Boolean).join(', ')],
                ]
                  .filter(([, value]) => value)
                  .map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
              </dl>
              {item.href && (
                <a href={item.href}>
                  Read about it
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        ) : (
          <p className="team-info">{SOON}</p>
        )}
      </section>

      <section className="card passes rise" style={{ '--i': 1 } as CSSProperties} aria-labelledby="passes-title">
        <h2 className="card-label" id="passes-title">
          <Ticket aria-hidden="true" strokeWidth={1.5} />
          Groups and events
        </h2>
        <ul>
          {items.map(({ event, group, place, when, photo }, i) => {
            const { pass, ink } = COLOURS[i % COLOURS.length]!
            return (
              <li key={event} style={{ '--i': i, '--pass': pass, '--pass-ink': ink } as CSSProperties}>
                <button className="pass" type="button" aria-pressed={i === current} onClick={() => choose(i)}>
                  <span className="pass-art">{photo ? <Image src={photo.src} alt={photo.alt} fill sizes="220px" /> : <Logo />}</span>
                  <b>{event}</b>
                  <small>{[group, when].filter(Boolean).join(', ') || place || person.name}</small>
                </button>
              </li>
            )
          })}
          {/* one blank pass, for what comes next */}
          <li style={{ '--i': items.length } as CSSProperties}>
            <div className="pass pass-blank">
              <span className="pass-art">
                <Logo />
              </span>
              <b>{SOON}</b>
            </div>
          </li>
        </ul>
      </section>
    </div>
  )
}
