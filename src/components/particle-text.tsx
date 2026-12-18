'use client'

import { useCallback, useRef } from 'react'
import { useCanvas, type Frame } from '@/lib/use-canvas'

const GATHER = 1 // seconds for the dots to form the words

type Dot = { x: number; y: number }

/** Where the ink is: one dot for every second pixel the text covers. */
function sample(text: string, w: number, h: number, font: string): Dot[] {
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(w))
  canvas.height = Math.max(1, Math.round(h))
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) return []
  ctx.font = font
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, w / 2, h / 2)
  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height)
  const dots: Dot[] = []
  for (let y = 0; y < canvas.height; y += 2) {
    for (let x = 0; x < canvas.width; x += 2) {
      if (data[(y * canvas.width + x) * 4 + 3]! > 110) dots.push({ x, y })
    }
  }
  return dots
}

/** Text that scatters into dots and gathers again whenever it changes. Decorative: give the text to screen readers separately. */
export default function ParticleText({ text, size = 15 }: { text: string; size?: number }) {
  const state = useRef<{ key: string; since: number; from: Dot[]; to: Dot[] }>(null)

  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, { w, h, t, dt, font }: Frame) => {
      const style = `400 ${size}px ${font}`
      const key = `${text} ${size} ${w} ${h}`
      if (state.current?.key !== key) {
        state.current = { key, since: t, from: state.current?.to ?? [], to: sample(text, w, h, style) }
      }
      const { since, from, to } = state.current
      // no time passes when motion is off, so show the finished words
      const progress = dt ? Math.min(1, (t - since) / GATHER) : 1
      const eased = 1 - (1 - progress) ** 3
      const loose = Math.sin(eased * Math.PI)

      ctx.fillStyle = '#f3f3f3'
      if (progress < 1) {
        ctx.globalAlpha = 1 - Math.max(0, progress - 0.8) * 5
        to.forEach((dot, i) => {
          const start = from.length ? from[(i * 7) % from.length]! : { x: w / 2 + Math.sin(i * 12.9) * w * 0.4, y: h / 2 + Math.cos(i * 78.2) * h * 0.3 }
          const x = start.x + (dot.x - start.x) * eased + Math.sin(i * 3.7) * 12 * loose
          const y = start.y + (dot.y - start.y) * eased + Math.cos(i * 5.3) * 7 * loose
          ctx.fillRect(x, y, 1.3, 1.3)
        })
      }
      ctx.globalAlpha = Math.max(0, progress - 0.8) * 5
      ctx.font = style
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(text, w / 2, h / 2)
      ctx.globalAlpha = 1
    },
    [text, size],
  )
  const canvas = useCanvas(draw, 60)

  return <canvas ref={canvas} aria-hidden="true" />
}
