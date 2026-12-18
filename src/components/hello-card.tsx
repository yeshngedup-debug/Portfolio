'use client'

import Link from 'next/link'
import { useCallback, useRef, useState } from 'react'
import { ArrowUpRight, Terminal } from 'lucide-react'
import { person } from '@/content'
import { drawLion } from '@/lib/ascii-lion'
import { useCanvas, type Frame } from '@/lib/use-canvas'
import Console from './console'

const SPIN = 0.5 // radians a second
const FAST = 2.2 // while the mouse is over the card

export default function HelloCard() {
  const over = useRef(false)
  const spin = useRef({ turn: -0.5, speed: SPIN })
  const draw = useCallback((ctx: CanvasRenderingContext2D, { w, h, t, dt, font }: Frame) => {
    const { current: turning } = spin
    turning.speed += ((over.current ? FAST : SPIN) - turning.speed) * Math.min(1, dt * 4)
    turning.turn += turning.speed * dt
    const scale = Math.min(h * 0.225, w * 0.22)
    drawLion(ctx, { cx: w - scale * 1.5, cy: h - scale * 1.85, floor: h - 26, scale, turn: turning.turn, t, font })
  }, [])
  const canvas = useCanvas(draw, 20)
  const [awake, setAwake] = useState(false)

  return (
    <article
      className="card hello rise"
      onPointerEnter={(event) => {
        over.current = event.pointerType === 'mouse'
      }}
      onPointerLeave={() => {
        over.current = false
      }}
    >
      <canvas ref={canvas} aria-hidden="true" />
      <h1>
        <span>Hello, I&rsquo;m</span> <span>{person.firstName}</span>
      </h1>
      <div className="hello-foot">
        <button className="card-link" type="button" aria-haspopup="dialog" onClick={() => setAwake(true)}>
          <Terminal aria-hidden="true" />
          Wake the console
        </button>
        <Link className="hello-contact" href="/contact">
          Contact
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
      {awake && <Console onClose={() => setAwake(false)} />}
    </article>
  )
}
