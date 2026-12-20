'use client'

import Link from 'next/link'
import { useCallback, useRef, useState } from 'react'
import { ArrowUpRight, Terminal } from 'lucide-react'
import { links, person } from '@/content'
import { drawLion, linger, type Touch } from '@/lib/ascii-lion'
import { useCanvas, type Frame } from '@/lib/use-canvas'
import Console from './console'

const SPIN = 0.5 // radians a second
const FULL = Math.PI * 2
const SIDE = 1.15 // how far it turns its head to the edge of the card
const DECODE = 1.5 // seconds the lion takes to come out of the code, once
const SETTLE = 0.9 // seconds until what the mouse disturbed is itself again

export default function HelloCard() {
  const mouse = useRef<number | null>(null) // from -1 at the left edge to 1 at the right
  const spin = useRef({ turn: -1, speed: SPIN })
  const touches = useRef<Touch[]>([])
  const age = useRef(0)
  const draw = useCallback((ctx: CanvasRenderingContext2D, { w, h, t, dt, font }: Frame) => {
    const { current: turning } = spin
    if (mouse.current === null) {
      turning.speed += (SPIN - turning.speed) * Math.min(1, dt * 2)
      turning.turn += turning.speed * dt
    } else {
      // it faces the visitor and looks to where the mouse is
      const goal = Math.round(turning.turn / FULL) * FULL + mouse.current * SIDE
      turning.turn += (goal - turning.turn) * Math.min(1, dt * 5)
      turning.speed = 0
    }
    touches.current = touches.current.map((touch) => ({ ...touch, heat: touch.heat - dt / SETTLE })).filter((touch) => touch.heat > 0)
    // beside the words and past the edge of the card, or under them on a phone
    const phone = w < 560
    const size = phone ? w * 0.8 : Math.min(h * 1.12, w * 0.52)
    // it comes out of code when the page opens, and goes back into it as the card is scrolled away
    if (performance.now() > 1100) age.current += dt // behind the loading screen it waits
    const box = ctx.canvas.getBoundingClientRect()
    const away = Math.min(1, Math.max(0, (60 - box.top) / box.height - 0.25) * 1.5)
    const noise = dt ? Math.min(1, Math.max(1 - age.current / DECODE, away)) : 0
    const cx = phone ? w / 2 : w - size * 0.44
    const cy = phone ? h - size * 0.36 : h * 0.52
    drawLion(ctx, { cx, cy, size, turn: linger(turning.turn), font, touches: touches.current, beat: Math.floor(t * 12), noise })
  }, [])
  const canvas = useCanvas(draw, 20)
  const [awake, setAwake] = useState(false)

  return (
    <article
      className="card hello"
      onPointerMove={(event) => {
        if (event.pointerType !== 'mouse') return
        const box = event.currentTarget.getBoundingClientRect()
        const x = event.clientX - box.left
        mouse.current = (x / box.width) * 2 - 1
        touches.current = [...touches.current.slice(-9), { x, y: event.clientY - box.top, heat: 1 }]
      }}
      onPointerLeave={() => {
        mouse.current = null
      }}
    >
      {/* the button below does the same for everyone else */}
      <canvas ref={canvas} aria-hidden="true" onClick={() => setAwake(true)} />
      <h1>
        <small>Hello, I&rsquo;m {person.firstName}.</small> {person.offer}
      </h1>
      <p>{person.offerDetail}</p>
      <div className="hello-foot">
        <Link className="go" href="/contact">
          Start a project
          <ArrowUpRight aria-hidden="true" />
        </Link>
        <button className="hello-wake" type="button" aria-haspopup="dialog" onClick={() => setAwake(true)}>
          <Terminal aria-hidden="true" />
          Wake the console
        </button>
      </div>
      <ul className="hello-links">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
      {awake && <Console onClose={() => setAwake(false)} />}
    </article>
  )
}
