'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowUpRight, ChevronRight, Globe } from 'lucide-react'
import { experience, person } from '@/content'
import { MAPS } from '@/land-dots'
import { useCalm, useCanvas, type Frame } from '@/lib/use-canvas'

type View = keyof typeof MAPS
const VIEWS: { id: View; label: string }[] = [
  { id: 'bhutan', label: 'Bhutan' },
  { id: 'asia', label: 'Asia' },
  { id: 'world', label: 'World' },
]

// Space kept clear for the title and switch above a whole-map view, and the info panel below it.
const CLEAR_TOP = 88
const CLEAR_BOTTOM = 116

const clamp = (value: number, low: number, high: number) => Math.max(low, Math.min(high, value))

function layout(view: View, w: number, h: number) {
  const map = MAPS[view]
  const columns = map.rows[0].length
  const rows = map.rows.length
  const homeColumn = (person.longitude - map.west) / map.stepX
  const homeRow = (map.north - person.latitude) / map.stepY

  let cell, left, top
  if (view === 'asia') {
    // fill the card, with Bhutan right of centre and above the info panel
    cell = Math.max(w / columns, h / rows, 7)
    left = clamp(w * 0.6 - homeColumn * cell, w - columns * cell, 0)
    top = clamp(h * 0.44 - homeRow * cell, h - rows * cell, 0)
  } else {
    // show the whole shape
    const room = h - CLEAR_TOP - CLEAR_BOTTOM
    cell = Math.min((w - 32) / columns, room / rows)
    left = (w - columns * cell) / 2
    top = CLEAR_TOP + (room - rows * cell) / 2
  }

  const dots: { x: number; y: number; near: number }[] = []
  const homeX = left + homeColumn * cell
  const homeY = top + homeRow * cell
  map.rows.forEach((row, j) => {
    for (let i = 0; i < row.length; i++) {
      const x = left + (i + 0.5) * cell
      const y = top + (j + 0.5) * cell
      if (row[i] !== '#' || x < -4 || x > w + 4 || y < -4 || y > h + 4) continue
      dots.push({ x, y, near: Math.hypot(x - homeX, y - homeY) })
    }
  })
  return { dots, homeX, homeY, radius: clamp(cell * 0.25, 0.8, 2.6) }
}

/** The still dots, drawn once per size and view so each frame only adds what moves. */
function drawBase({ dots, radius }: ReturnType<typeof layout>, w: number, h: number, alpha: number) {
  const canvas = document.createElement('canvas')
  const scale = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.round(w * scale)
  canvas.height = Math.round(h * scale)
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas
  ctx.scale(scale, scale)
  ctx.fillStyle = '#ffffff'
  for (const { x, y, near } of dots) {
    ctx.globalAlpha = alpha + 0.3 * Math.max(0, 1 - near / 60)
    ctx.beginPath()
    ctx.arc(x, y, radius, 0, Math.PI * 2)
    ctx.fill()
  }
  return canvas
}

export default function MapCard({ linked = false }: { linked?: boolean }) {
  const calm = useCalm()
  const [view, setView] = useState<View>('asia')
  const [current, setCurrent] = useState(0)
  const color = experience[current]?.color ?? '#ffffff'
  const cache = useRef<{ key: string; view: View; since: number; map: ReturnType<typeof layout>; base: HTMLCanvasElement }>(null)

  useEffect(() => {
    if (calm) return
    const timer = setTimeout(() => setCurrent((current + 1) % experience.length), 5000)
    return () => clearTimeout(timer)
  }, [calm, current])

  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, { w, h, t, dt, font }: Frame) => {
      const key = `${view} ${w} ${h}`
      if (cache.current?.key !== key) {
        const map = layout(view, w, h)
        const since = cache.current?.view === view ? cache.current.since : t
        cache.current = { key, view, since, map, base: drawBase(map, w, h, view === 'asia' ? 0.36 : 0.55) }
      }
      const { map, base, since } = cache.current
      const { dots, homeX, homeY, radius } = map
      const age = t - since

      // a new view fades in; with motion off no time passes, so show it at once
      ctx.globalAlpha = dt ? Math.min(1, 0.1 + age * 2.5) : 1
      ctx.drawImage(base, 0, 0, w, h)

      const reach = 480
      const wave = (age * 75 + (dt ? 0 : 150)) % reach
      ctx.fillStyle = color
      for (const { x, y, near } of dots) {
        const lit = 1 - Math.abs(near - wave) / 34
        if (lit <= 0) continue
        ctx.globalAlpha = lit * (1 - wave / reach)
        ctx.beginPath()
        ctx.arc(x, y, radius, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.globalAlpha = 0.25
      ctx.beginPath()
      ctx.arc(homeX, homeY, 11 + Math.sin(t * 2.5) * 2, 0, Math.PI * 2)
      ctx.fill()
      ctx.globalAlpha = 1
      ctx.beginPath()
      ctx.arc(homeX, homeY, 5, 0, Math.PI * 2)
      ctx.fill()

      const label = `${person.latitude}° N ${person.longitude}° E`
      ctx.font = `400 11px ${font}`
      const width = ctx.measureText(label).width + 22
      const x = clamp(homeX - width / 2, 10, w - width - 10)
      ctx.beginPath()
      ctx.roundRect(x, homeY - 46, width, 26, 8)
      ctx.fillStyle = 'rgb(16 16 16 / .95)'
      ctx.fill()
      ctx.strokeStyle = color
      ctx.lineWidth = 1
      ctx.stroke()
      ctx.fillStyle = '#f3f3f3'
      ctx.textAlign = 'left'
      ctx.textBaseline = 'middle'
      ctx.fillText(label, x + 11, homeY - 32.5)
    },
    [color, view],
  )
  const canvas = useCanvas(draw, 30)

  return (
    <article className="card map rise" style={{ '--i': 4 } as CSSProperties}>
      <canvas ref={canvas} aria-hidden="true" />
      <h2 className="card-label">
        <Globe aria-hidden="true" strokeWidth={1.5} />
        My experience
      </h2>
      <div className="map-views" role="group" aria-label="Map view">
        {VIEWS.map(({ id, label }) => (
          <button key={id} type="button" aria-pressed={id === view} onClick={() => setView(id)}>
            {label}
          </button>
        ))}
      </div>
      <ul className="sr-only">
        {experience.map((item) => (
          <li key={item.title}>
            {item.label}: {item.title}. {item.detail}.
          </li>
        ))}
      </ul>
      <div className="map-info">
        <ul aria-hidden="true">
          {experience.map((item, i) => (
            <li key={item.title} data-on={i === current} style={{ '--dot': item.color } as CSSProperties}>
              <small>
                <i />
                {item.label}
              </small>
              <b>{item.title}</b>
              <p>{item.detail}</p>
            </li>
          ))}
        </ul>
        <button type="button" aria-label="Show next experience" onClick={() => setCurrent((current + 1) % experience.length)}>
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>
      {linked && (
        <Link className="card-link" href="/profile">
          View profile
          <ArrowUpRight aria-hidden="true" />
        </Link>
      )}
    </article>
  )
}
