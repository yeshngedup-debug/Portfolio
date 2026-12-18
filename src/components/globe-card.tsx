'use client'

import { useCallback, useRef } from 'react'
import { person } from '@/content'
import { MAPS } from '@/land-dots'
import { useBhutanClock } from '@/lib/bhutan-clock'
import { nextLetter } from '@/lib/letters'
import { useCanvas, type Frame } from '@/lib/use-canvas'

const RAD = Math.PI / 180
const HOME = { lat: person.latitude * RAD, lon: person.longitude * RAD }
const TILT = 14 * RAD
const FLIGHT = 1.7 // seconds a letter takes to reach Bhutan
const GAP = 0.09 // seconds between letters that are waiting
const IDLE_GAP = 1.5
const GREETING = 'KUZUZANGPO' // hello in Bhutan, sent while nobody is typing

const LAND = MAPS.world.rows.flatMap((row, j) => {
  const lat = (MAPS.world.north - (j + 0.5) * MAPS.world.stepY) * RAD
  return [...row].flatMap((cell, i) =>
    cell === '#' ? [{ sin: Math.sin(lat), cos: Math.cos(lat), lon: (MAPS.world.west + (i + 0.5) * MAPS.world.stepX) * RAD }] : [],
  )
})

/** Where the sun is overhead at this moment, close enough to draw day and night. */
function sunAt(now: Date) {
  const hours = now.getUTCHours() + now.getUTCMinutes() / 60
  const day = (now.getTime() - Date.UTC(now.getUTCFullYear(), 0, 1)) / 86_400_000
  const lat = -23.44 * RAD * Math.cos(((day + 10) / 365.25) * Math.PI * 2)
  return { sin: Math.sin(lat), cos: Math.cos(lat), lon: (12 - hours) * 15 * RAD }
}

type Flight = { letter: string; since: number; from: number; typed: boolean }

export default function GlobeCard() {
  const { text, compared } = useBhutanClock()
  const mouse = useRef({ x: 0, y: 0 })
  const scene = useRef({ x: 0, y: 0, minute: -1, sun: sunAt(new Date(0)), began: -1, sent: 0, last: 0, flights: [] as Flight[], rings: [] as number[] })

  const draw = useCallback((ctx: CanvasRenderingContext2D, { w, h, t, dt, font }: Frame) => {
    const { current: now } = scene
    const minute = Math.floor(Date.now() / 60_000)
    if (minute !== now.minute) {
      now.minute = minute
      now.sun = sunAt(new Date())
    }
    if (dt && now.began < 0) now.began = t
    const ease = Math.min(1, dt * 3)
    now.x += (mouse.current.x - now.x) * ease
    now.y += (mouse.current.y - now.y) * ease

    const narrow = w < 560
    const radius = narrow ? Math.min(w * 0.37, h * 0.25) : Math.min(h * 0.43, w * 0.31)
    const cx = narrow ? w * 0.5 : w - radius * 1.14
    const cy = h * (narrow ? 0.48 : 0.52)
    // it spins in, then sways so that Bhutan always faces the visitor
    const arrival = dt ? 2.6 * Math.exp((now.began - t) * 1.6) : 0
    const turn = HOME.lon - 0.12 + (dt ? Math.sin(t * 0.3) * 0.4 : 0) - now.x * 0.5 - arrival
    const tilt = TILT + now.y * 0.3
    const [sinTilt, cosTilt] = [Math.sin(tilt), Math.cos(tilt)]
    const place = (sin: number, cos: number, lon: number) => {
      const along = cos * Math.cos(lon - turn)
      return { x: cx + radius * cos * Math.sin(lon - turn), y: cy - radius * (cosTilt * sin - sinTilt * along), z: sinTilt * sin + cosTilt * along }
    }

    const glow = ctx.createRadialGradient(cx, cy, radius * 0.2, cx, cy, radius * 1.12)
    glow.addColorStop(0, 'rgb(255 255 255 / .015)')
    glow.addColorStop(0.88, 'rgb(255 255 255 / .07)')
    glow.addColorStop(0.9, 'rgb(255 255 255 / .05)')
    glow.addColorStop(1, 'rgb(255 255 255 / 0)')
    ctx.fillStyle = glow
    ctx.beginPath()
    ctx.arc(cx, cy, radius * 1.12, 0, Math.PI * 2)
    ctx.fill()

    const dot = Math.max(0.9, radius * 0.0095)
    ctx.fillStyle = '#ffffff'
    for (const { sin, cos, lon } of LAND) {
      const { x, y, z } = place(sin, cos, lon)
      if (z < 0.02) continue
      const sunlight = now.sun.sin * sin + now.sun.cos * cos * Math.cos(lon - now.sun.lon)
      const day = Math.max(0, Math.min(1, sunlight * 4 + 0.5))
      ctx.globalAlpha = (0.2 + day * 0.7) * Math.min(1, 0.25 + z * 1.4)
      ctx.beginPath()
      ctx.arc(x, y, dot * (0.55 + z * 0.75), 0, Math.PI * 2)
      ctx.fill()
    }

    const home = place(Math.sin(HOME.lat), Math.cos(HOME.lat), HOME.lon)
    if (dt) {
      if (t - now.last > GAP) {
        const typed = nextLetter()
        if (typed || t - now.last > IDLE_GAP) {
          const letter = typed ?? GREETING[now.sent % GREETING.length]!
          now.sent += typed ? 0 : 1
          now.last = t
          now.flights.push({ letter, since: t, from: 0.2 + 0.6 * Math.abs(Math.sin(t * 91.7)), typed: Boolean(typed) })
        }
      }
      now.flights = now.flights.filter((flight) => {
        const landed = t - flight.since >= FLIGHT
        if (landed) now.rings.push(t)
        return !landed
      })
      now.rings = now.rings.filter((since) => t - since < 1)
    }

    ctx.strokeStyle = ctx.fillStyle = '#f2b84b'
    ctx.lineWidth = 1
    for (const since of dt ? now.rings : [t - 0.4]) {
      const age = t - since
      ctx.globalAlpha = (1 - age) * 0.8
      ctx.beginPath()
      ctx.arc(home.x, home.y, 5 + age * 24, 0, Math.PI * 2)
      ctx.stroke()
    }
    ctx.globalAlpha = 1
    ctx.beginPath()
    ctx.arc(home.x, home.y, 4.5, 0, Math.PI * 2)
    ctx.fill()

    // letters come from the form: from the right beside it, from below when the cards are stacked
    const stacked = window.innerWidth <= 1180
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    if (dt) {
      for (const { letter, since, from, typed } of now.flights) {
        const p = (t - since) / FLIGHT
        const eased = p * p * (3 - 2 * p)
        const start = stacked ? { x: w * from, y: h + 12 } : { x: w + 12, y: h * from }
        const bend = stacked ? { x: start.x, y: home.y + h * 0.1 } : { x: w * 0.9, y: start.y - h * 0.3 }
        const [a, b, c] = [(1 - eased) ** 2, 2 * eased * (1 - eased), eased ** 2]
        ctx.globalAlpha = typed ? 1 : 0.6
        ctx.fillStyle = typed ? '#f2b84b' : '#ffffff'
        ctx.font = `500 ${(typed ? 22 : 15) - eased * 9}px ${font}`
        ctx.fillText(letter, a * start.x + b * bend.x + c * home.x, a * start.y + b * bend.y + c * home.y)
      }
    }
    ctx.globalAlpha = 1
  }, [])
  const canvas = useCanvas(draw)

  return (
    <article
      className="card globe rise"
      onPointerMove={(event) => {
        if (event.pointerType !== 'mouse') return
        const box = event.currentTarget.getBoundingClientRect()
        mouse.current = { x: ((event.clientX - box.left) / box.width) * 2 - 1, y: ((event.clientY - box.top) / box.height) * 2 - 1 }
      }}
      onPointerLeave={() => {
        mouse.current = { x: 0, y: 0 }
      }}
    >
      <canvas ref={canvas} aria-hidden="true" />
      <h1>Have a project in mind?</h1>
      <div className="globe-foot">
        <p>I work with businesses and startups to turn ideas into products that actually work and scale.</p>
        <p className="globe-time">
          <time>{text}</time> in Bhutan <small>{compared}</small>
        </p>
      </div>
    </article>
  )
}
