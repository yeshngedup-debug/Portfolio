'use client'

import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { experience, person } from '@/content'
import { MAPS } from '@/land-dots'
import { useCalm } from '@/lib/use-canvas'
import { clamp, settle, useGlide, useSteps } from '@/lib/use-steps'
import CodeText from './code-text'

const VIEWS = ['World', 'Asia', 'Bhutan']
const THIMPHU = { latitude: 27.4728, longitude: 89.639 }
const ACCENT = '#f2b84b'

const { exp, log, max, min } = Math
const mix = (from: number, to: number, way: number) => from + (to - from) * way
const between = (low: number, high: number, value: number) => {
  const way = max(0, min(1, (value - low) / (high - low)))
  return way * way * (3 - 2 * way)
}
const soft = (place: number) => Math.floor(place) + between(0, 1, place % 1)

type Land = { stepX: number; stepY: number; squares: (readonly [number, number])[] }
/** Land as longitude and latitude, one for each square of a map. */
const land = Object.fromEntries(
  Object.entries(MAPS).map(([name, { west, north, stepX, stepY, rows }]): [string, Land] => [
    name,
    { stepX, stepY, squares: rows.flatMap((row, j) => [...row].flatMap((mark, i) => (mark === '#' ? [[west + (i + 0.5) * stepX, north - (j + 0.5) * stepY] as const] : []))) },
  ]),
) as Record<keyof typeof MAPS, Land>

/** Draws the map at a place between the views: 0 the world, 1 Asia, 2 Bhutan. Large squares give way to smaller ones on the way in. */
function drawMap(ctx: CanvasRenderingContext2D, w: number, h: number, font: string, place: number) {
  const wide = w > 760
  // pixels for a degree, and where Bhutan is on the canvas, for each view
  const left = wide ? w * 0.24 : 12 // room for the words
  const whole = min((w - left - 12) / 356, (h * (wide ? 0.92 : 0.5)) / 136)
  const centre = { x: w * (wide ? 0.66 : 0.5), y: h * (wide ? 0.52 : 0.43) }
  const views = [
    { scale: whole, x: (w + left - 12 - 356 * whole) / 2 + (person.longitude + 172) * whole, y: (wide ? (h - 136 * whole) / 2 : h * 0.27) + (78 - person.latitude) * whole },
    { scale: wide ? 15 : 8, ...centre },
    { scale: min((w * (wide ? 0.56 : 0.9)) / 3.5, (h * (wide ? 0.8 : 0.5)) / 1.8), ...centre },
  ]
  const from = min(Math.floor(place), 1)
  const [a, b] = [views[from]!, views[from + 1]!]
  const way = place - from
  const full = views[2]!.scale // smaller on a phone
  const scale = exp(mix(log(a.scale), log(b.scale), way))
  const [homeX, homeY] = [mix(a.x, b.x, way), mix(a.y, b.y, way)]
  const toX = (longitude: number) => homeX + (longitude - person.longitude) * scale
  const toY = (latitude: number) => homeY - (latitude - person.latitude) * scale

  ctx.globalAlpha = 1
  ctx.clearRect(0, 0, w, h)
  const layer = (name: keyof typeof MAPS, shown: number, colour: string, fill: number) => {
    if (shown <= 0.01) return
    const { stepX, stepY, squares } = land[name]
    const [across, down] = [max(stepX * scale * fill, 0.9), max(stepY * scale * fill, 0.9)]
    ctx.fillStyle = colour
    ctx.globalAlpha = shown
    for (const [longitude, latitude] of squares) {
      const x = toX(longitude)
      const y = toY(latitude)
      if (x > -across && x < w + across && y > -down && y < h + down) ctx.fillRect(x - across / 2, y - down / 2, across, down)
    }
  }
  const closer = between(whole * 1.4, whole * 2.4, scale)
  layer('world', 1 - closer, '#5a5a5d', 0.62)
  layer('asia', closer * (1 - between(full * 0.2, full * 0.55, scale)), '#5a5a5d', 0.62)
  layer('bhutan', 1, ACCENT, mix(1.15, 0.72, between(full * 0.1, full * 0.55, scale)))

  const label = (text: string, x: number, y: number, shown: number) => {
    if (shown <= 0.01) return
    ctx.globalAlpha = shown
    ctx.textBaseline = 'middle'
    ctx.font = `500 ${wide ? 17 : 15}px ${font}`
    const width = ctx.measureText(text).width + 22
    const left = min(x - width / 2, w - width - 8)
    ctx.beginPath()
    ctx.roundRect(left, y - 34, width, 32, 8)
    ctx.fillStyle = '#f3f3f3'
    ctx.fill()
    ctx.fillStyle = '#111'
    ctx.fillText(text, left + 11, y - 17.5)
  }
  label('Bhutan', homeX, homeY - max(6, scale) - 4, 1 - between(full * 0.2, full * 0.4, scale))
  const near = between(full * 0.4, full * 0.75, scale)
  if (near <= 0.01) return
  const [x, y] = [toX(THIMPHU.longitude), toY(THIMPHU.latitude)]
  ctx.globalAlpha = near
  ctx.fillStyle = '#151515'
  ctx.fillRect(x - 11, y - 11, 22, 22)
  ctx.fillStyle = '#fff'
  ctx.fillRect(x - 6, y - 6, 12, 12)
  label('GCIT, Thimphu', x, y - 18, near)
}

/** Where I am, from the whole world down to my college, and what I have done there. Scrolling goes in. */
export default function PlaceMap() {
  const { root, step, pinned, narrow, pick, show } = useSteps()
  const calm = useCalm()
  const [picked, setPicked] = useState(false)
  const passing = narrow && !calm && !picked // on a phone it goes in while it scrolls past, until a view is picked
  const canvas = useRef<HTMLCanvasElement>(null)
  const place = useRef(0)

  const paint = useCallback(() => {
    const element = canvas.current
    const ctx = element?.getContext('2d')
    if (!element || !ctx) return
    const { clientWidth: w, clientHeight: h } = element
    const dense = min(window.devicePixelRatio || 1, 2)
    if (element.width !== Math.round(w * dense) || element.height !== Math.round(h * dense)) {
      element.width = Math.round(w * dense)
      element.height = Math.round(h * dense)
    }
    ctx.setTransform(dense, 0, 0, dense, 0, 0)
    drawMap(ctx, w, h, getComputedStyle(element).fontFamily, place.current)
  }, [])

  useEffect(() => {
    if (!canvas.current) return
    const resize = new ResizeObserver(paint)
    resize.observe(canvas.current)
    document.fonts.addEventListener('loadingdone', paint)
    return () => {
      resize.disconnect()
      document.fonts.removeEventListener('loadingdone', paint)
    }
  }, [paint])

  useGlide(root, pinned, (at) => {
    const next = soft(settle(at, VIEWS.length - 1))
    show(Math.round(next))
    if (next === place.current) return
    place.current = next
    paint()
  })

  useEffect(() => {
    if (!passing) return
    const read = () => {
      if (!canvas.current) return // the page was left on the way
      const { top, height } = canvas.current.getBoundingClientRect()
      const tall = window.innerHeight
      // the whole way while the map itself is in the window
      const next = settle(clamp((tall * 0.5 - top) / (height * 0.45)) * VIEWS.length, VIEWS.length - 1)
      show(Math.round(next))
      if (next === place.current) return
      place.current = next
      paint()
    }
    read()
    window.addEventListener('scroll', read, { passive: true })
    return () => window.removeEventListener('scroll', read)
  }, [passing, show, paint])

  // where nothing is held still, a button takes it there
  useEffect(() => {
    if (pinned || passing) return
    if (calm) {
      place.current = step
      return paint()
    }
    const start = place.current
    const began = performance.now()
    let frame = requestAnimationFrame(function move(now) {
      const way = between(0, 1, (now - began) / 1300)
      place.current = mix(start, step, way)
      paint()
      if (way < 1) frame = requestAnimationFrame(move)
    })
    return () => cancelAnimationFrame(frame)
  }, [pinned, passing, calm, step, paint])

  return (
    <section aria-labelledby="place">
      <div className="steps place-map" ref={root} data-pinned={pinned} style={{ '--steps': VIEWS.length } as CSSProperties}>
        {VIEWS.map((view, i) => (
          <i key={view} className="step-mark" style={{ '--i': i } as CSSProperties} aria-hidden="true" />
        ))}
        <div className="steps-view">
          <div className="place-card">
            <canvas ref={canvas} aria-hidden="true" />
            <h2 id="place">
              <CodeText>Where I am</CodeText>
            </h2>
            <div className="place-views" role="group" aria-label="Map view">
              {VIEWS.map((view, i) => (
                <button key={view} type="button" aria-pressed={i === step} onClick={() => {
                    setPicked(true)
                    pick(i)
                  }}>
                  {view}
                </button>
              ))}
            </div>
            <ul>
              {experience.map(({ label, title, detail }) => (
                <li key={title}>
                  <b>{title}</b>
                  <span>{label}</span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
