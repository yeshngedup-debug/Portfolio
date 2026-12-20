'use client'

import { useCallback, useRef } from 'react'
import { person } from '@/content'
import { MAPS } from '@/land-dots'
import { useCanvas, type Frame } from '@/lib/use-canvas'

const RAD = Math.PI / 180
const HOME = { lat: person.latitude * RAD, lon: person.longitude * RAD }
const TILT = 14 * RAD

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

/**
 * The world with the real daylight of this moment on it, and Bhutan in saffron. It turns to Bhutan when it comes
 * into view, and after that only with the mouse.
 */
export default function Globe() {
  const mouse = useRef({ x: 0, y: 0 })
  const scene = useRef({ x: 0, y: 0, minute: -1, sun: sunAt(new Date(0)), began: -1 })

  const draw = useCallback((ctx: CanvasRenderingContext2D, { w, h, t, dt }: Frame) => {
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

    const radius = Math.min(h * 0.44, w * 0.44)
    const [cx, cy] = [w / 2, h / 2]
    const arrival = dt ? 2.6 * Math.exp((now.began - t) * 1.6) : 0
    const turn = HOME.lon - 0.12 - now.x * 0.5 - arrival
    const tilt = TILT + now.y * 0.3
    const [sinTilt, cosTilt] = [Math.sin(tilt), Math.cos(tilt)]
    const place = (sin: number, cos: number, lon: number) => {
      const along = cos * Math.cos(lon - turn)
      return { x: cx + radius * cos * Math.sin(lon - turn), y: cy - radius * (cosTilt * sin - sinTilt * along), z: sinTilt * sin + cosTilt * along }
    }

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
    ctx.strokeStyle = ctx.fillStyle = '#f2b84b'
    ctx.lineWidth = 1.5
    ctx.globalAlpha = 0.7
    ctx.beginPath()
    ctx.arc(home.x, home.y, radius * 0.06, 0, Math.PI * 2)
    ctx.stroke()
    ctx.globalAlpha = 1
    ctx.beginPath()
    ctx.arc(home.x, home.y, radius * 0.022, 0, Math.PI * 2)
    ctx.fill()
  }, [])
  const canvas = useCanvas(draw)

  return (
    <canvas
      className="globe"
      ref={canvas}
      aria-hidden="true"
      onPointerMove={(event) => {
        if (event.pointerType !== 'mouse') return
        const box = event.currentTarget.getBoundingClientRect()
        mouse.current = { x: ((event.clientX - box.left) / box.width) * 2 - 1, y: ((event.clientY - box.top) / box.height) * 2 - 1 }
      }}
      onPointerLeave={() => {
        mouse.current = { x: 0, y: 0 }
      }}
    />
  )
}
