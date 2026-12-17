'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { answers, projects, type Project } from '@/content'
import { useCalm, useCanvas, type Frame } from '@/lib/use-canvas'
import ParticleText from './particle-text'
import ProjectArt from './project-art'
import ProjectDialog from './project-dialog'

const PERSPECTIVE = 420 // matches .tunnel-cards
const FAR = 2800
const RING = 220
const SPEED = 85
const SLOW = 10 // while the mouse is on a picture, so it can be read and clicked
const TAG_FROM = 300 // the picture that has come this close carries the name tag

const WALLS = [
  { x: -1, y: -0.2, turn: 'rotateY(90deg)' },
  { x: 1, y: 0.1, turn: 'rotateY(-90deg)' },
  { x: -0.35, y: 1, turn: 'rotateX(90deg)' },
  { x: 0.4, y: -1, turn: 'rotateX(-90deg)' },
  { x: -1, y: 0.3, turn: 'rotateY(90deg)' },
  { x: 1, y: -0.25, turn: 'rotateY(-90deg)' },
  { x: 0.3, y: 1, turn: 'rotateX(90deg)' },
  { x: -1, y: 0, turn: 'rotateY(90deg)' },
  { x: 1, y: 0.3, turn: 'rotateY(-90deg)' },
]
const CARDS = WALLS.map((wall, i) => ({ ...wall, project: projects[i % projects.length]! }))
const SPACING = FAR / CARDS.length

// Fixed pseudo-random stars, so every visit and every render agrees.
const STARS = Array.from({ length: 70 }, (_, i) => {
  const random = (seed: number) => Math.abs(Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453) % 1
  return {
    x: random(1) * 2 - 1,
    y: random(2) * 2 - 1,
    depth: random(3) * FAR,
    color: ['#ffffff', '#ffffff', '#f2b84b', '#46d6b0', '#ef7fb4'][Math.floor(random(4) * 5)] ?? '#ffffff',
  }
})

const wrap = (value: number, size: number) => ((value % size) + size) % size

export default function TunnelCard() {
  const cards = useRef<(HTMLDivElement | null)[]>([])
  const calm = useCalm()
  const [answer, setAnswer] = useState(0)
  const tag = useRef<HTMLDivElement>(null)
  const [tagged, setTagged] = useState(0)
  const [open, setOpen] = useState<Project | null>(null)
  const hovered = useRef<number | null>(null)
  const travel = useRef({ distance: 340, speed: SPEED })

  useEffect(() => {
    if (calm) return
    const timer = setInterval(() => {
      if (!document.hidden) setAnswer((i) => (i + 1) % answers.length)
    }, 3200)
    return () => clearInterval(timer)
  }, [calm])

  const draw = useCallback((ctx: CanvasRenderingContext2D, { w, h, dt }: Frame) => {
    const halfW = w * 0.6
    const halfH = h * 0.6
    const { current: moving } = travel
    moving.speed += ((hovered.current === null ? SPEED : SLOW) - moving.speed) * Math.min(1, dt * 6)
    moving.distance += moving.speed * dt
    const travelled = moving.distance
    const fade = (depth: number) => Math.max(0, 1 - depth / FAR) ** 1.6
    const project = (x: number, y: number, depth: number) => {
      const s = PERSPECTIVE / (PERSPECTIVE + depth)
      return [w / 2 + x * s, h / 2 + y * s] as const
    }

    // rings coming closer
    ctx.lineWidth = 1
    for (let depth = RING - wrap(travelled, RING) - RING; depth < FAR; depth += RING) {
      const [left, top] = project(-halfW, -halfH, depth)
      ctx.strokeStyle = `rgb(255 255 255 / ${0.24 * fade(Math.max(0, depth))})`
      ctx.strokeRect(left, top, w - 2 * left, h - 2 * top)
    }
    // lines running to the far end
    ctx.strokeStyle = 'rgb(255 255 255 / .13)'
    ctx.beginPath()
    for (let i = 0; i <= 6; i++) {
      const across = (i / 3 - 1) * halfW
      const down = (i / 3 - 1) * halfH
      const edges = [[across, -halfH], [across, halfH], [-halfW, down], [halfW, down]] as const
      for (const [x, y] of edges) {
        ctx.moveTo(...project(x, y, -60))
        ctx.lineTo(...project(x, y, FAR))
      }
    }
    ctx.stroke()

    for (const star of STARS) {
      const depth = wrap(star.depth - travelled * 1.3, FAR)
      const [x, y] = project(star.x * halfW, star.y * halfH, depth)
      ctx.globalAlpha = fade(depth)
      ctx.fillStyle = star.color
      ctx.beginPath()
      ctx.arc(x, y, 1.5, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.globalAlpha = 1

    CARDS.forEach((card, i) => {
      const element = cards.current[i]
      if (!element) return
      const depth = wrap(i * SPACING - travelled, FAR) - 120
      element.style.opacity = String(Math.min(1, (FAR - depth) / 900) * Math.min(1, (depth + 120) / 120))
      element.style.transform = `translate3d(${card.x * halfW * 0.97}px, ${card.y * halfH * 0.97}px, ${-depth}px) ${card.turn}`

      // the picture under the mouse is named; otherwise the one in this stretch, which always holds exactly one
      const named = hovered.current === null ? depth >= TAG_FROM && depth < TAG_FROM + SPACING : hovered.current === i
      if (!tag.current || !named) return
      const [x, y] = project(card.x * halfW, card.y * halfH, depth)
      const { offsetWidth, offsetHeight } = tag.current
      const left = Math.max(10, Math.min(w - offsetWidth - 10, x - offsetWidth / 2))
      const above = y - offsetHeight - 44
      const top = Math.min(h - offsetHeight - 56, above < 10 ? y + 36 : above) // under a picture on the ceiling
      tag.current.style.transform = `translate(${left}px, ${top}px)`
      setTagged(i)
    })
  }, [])
  const canvas = useCanvas(draw)

  return (
    <>
      <article className="card tunnel rise" style={{ '--i': 3 } as CSSProperties}>
        <canvas ref={canvas} aria-hidden="true" />
        <div className="tunnel-cards" aria-hidden="true">
          {CARDS.map((card, i) => (
            // a shortcut for the mouse; the link below leads to the same projects for everyone
            <div
              key={i}
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') hovered.current = i
              }}
              onPointerLeave={() => {
                hovered.current = null
              }}
              onClick={() => {
                hovered.current = null // the dialog covers the picture, so it never hears the mouse leave
                setOpen(card.project)
              }}
              ref={(element) => {
                cards.current[i] = element
              }}
            >
              <ProjectArt project={card.project} sizes="250px" decorative />
            </div>
          ))}
        </div>
        <div className="tunnel-tag" ref={tag} aria-hidden="true">
          <small>
            {CARDS[tagged]!.project.category}, {CARDS[tagged]!.project.year}
          </small>
          <b>{CARDS[tagged]!.project.name}</b>
        </div>
        <div className="chat">
          <h2 className="chat-q">Who are you?</h2>
          <p className="sr-only">{answers.join(' ')}</p>
          <div className="chat-a" aria-hidden="true">
            <ParticleText text={answers[answer]!} />
          </div>
        </div>
        <Link className="card-link" href="/projects">
          View projects
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </article>
      {open && <ProjectDialog project={open} onClose={() => setOpen(null)} />}
    </>
  )
}
