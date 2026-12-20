import { LION } from '@/components/logo'

const RAMP = '.:-=+*#%@'
const CELL_W = 5
const CELL_H = 8
const COLORS = [...RAMP].map((_, i) => `rgb(255 255 255 / ${0.34 + (i / RAMP.length) * 0.6})`)

const MASK = 256 // the lion is traced onto a grid this many pixels a side
const DEPTH = 0.055 // half the thickness of the cut-out, as a share of its height
const PHASES = 240 // steps in a full turn
const LIGHT = (() => {
  const [x, z] = [-0.55, 0.8]
  const length = Math.hypot(x, z)
  return { x: x / length, z: z / length }
})()

let mask: Uint8Array | null = null

/** Which squares of a MASK by MASK grid the lion covers. Built once, the first time it is drawn. */
function lionMask() {
  if (mask) return mask
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = MASK
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  mask = new Uint8Array(MASK * MASK)
  if (!ctx) return mask
  ctx.scale(MASK / 512, MASK / 512)
  ctx.fill(new Path2D(LION), 'evenodd')
  const { data } = ctx.getImageData(0, 0, MASK, MASK)
  for (let i = 0; i < mask.length; i++) mask[i] = data[i * 4 + 3]! > 127 ? 1 : 0
  return mask
}

function covered(lion: Uint8Array, u: number, v: number) {
  const x = Math.floor((u + 0.5) * MASK)
  const y = Math.floor((v + 0.5) * MASK)
  return x >= 0 && y >= 0 && x < MASK && y < MASK && lion[y * MASK + x] === 1
}

/**
 * Brightness from 0 to 1 where a straight-on ray meets the lion, or -1 if it misses.
 * `x` and `v` run from -0.5 to 0.5 across the lion; it has turned `cos`/`sin` about its upright axis.
 */
function shade(lion: Uint8Array, x: number, v: number, cos: number, sin: number) {
  let wasInside = false
  for (let z = 0.56; z > -0.56; z -= 0.008) {
    const u = x * cos - z * sin
    const d = x * sin + z * cos
    const inside = Math.abs(d) <= DEPTH
    if (inside && covered(lion, u, v)) {
      // came in through the flat face, or through the cut edge of the lion
      const face = !wasInside
      const nx = face ? Math.sign(cos || 1) * sin : -Math.sign(sin || 1) * cos
      const nz = face ? Math.abs(cos) : Math.abs(sin)
      // the light also falls from above, so the lion dims towards its chin
      const light = (nx * LIGHT.x + nz * LIGHT.z) * (1 - v * 0.4)
      return Math.max(0.1, face ? light : light * 0.8 + 0.12)
    }
    wasInside = inside
  }
  return -1
}

/** The costly shading is done once for each step of the turn and reused. The greeting card and the console each keep their own size. */
const shaded = new Map<string, Int8Array[]>()

function glyphs(size: number, columns: number, rows: number, phase: number) {
  const key = size.toFixed(1)
  let phases = shaded.get(key)
  if (!phases) {
    // sizes left over from resizing the window are dropped, oldest first
    if (shaded.size > 2) shaded.delete(shaded.keys().next().value!)
    phases = []
    shaded.set(key, phases)
  }
  const angle = (phase / PHASES) * Math.PI * 2
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)]
  const lion = lionMask()
  return (phases[phase] ??= Int8Array.from({ length: columns * rows }, (_, i) => {
    const x = ((i % columns) - (columns - 1) / 2) * CELL_W
    const y = (Math.floor(i / columns) - (rows - 1) / 2) * CELL_H
    const light = shade(lion, x / size, y / size, cos, sin)
    return light < 0 ? -1 : Math.min(RAMP.length - 1, Math.floor(light * RAMP.length))
  }))
}

/** Where the mouse has been, and how fresh that is: 1 for now, 0 for gone. */
export type Touch = { x: number; y: number; heat: number }
const REACH = 84 // how far around the mouse the characters are disturbed
const CODE = '0123456789ABCDEF'

/** A number from 0 to 1 that looks like chance, but is the same for the same cell and beat. */
const chanceAt = (cell: number, beat: number) => {
  const value = Math.sin(cell * 12.9898 + beat * 78.233) * 43758.5453
  return value - Math.floor(value)
}

/** How disturbed a spot is, from 0 to 1. */
const heatAt = (touches: Touch[], x: number, y: number) =>
  touches.reduce((most, touch) => Math.max(most, touch.heat * (1 - Math.hypot(x - touch.x, y - touch.y) / REACH)), 0)

/** Writes a grid of brightness levels as characters. Near the mouse they turn to code for a moment. */
function drawGlyphs(ctx: CanvasRenderingContext2D, grid: Int8Array, columns: number, rows: number, cx: number, cy: number, font: string, touches: Touch[], beat: number, noise: number) {
  ctx.font = `600 8px ${font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  grid.forEach((level, i) => {
    if (level < 0) return
    const x = cx + ((i % columns) - (columns - 1) / 2) * CELL_W
    const y = cy + (Math.floor(i / columns) - (rows - 1) / 2) * CELL_H
    // an edge of chance, so the disturbed part is ragged and not a disc
    // the noisier, the more of it is gone and the more of the rest is code
    if (noise > 0 && chanceAt(i, 0) < noise * noise * 1.1) return
    const chance = touches.length || noise > 0 ? chanceAt(i, beat) : 0
    const disturbed = (noise > 0 && chance < noise) || (touches.length > 0 && heatAt(touches, x, y) > chance * 0.7 + 0.08)
    ctx.fillStyle = disturbed ? '#f2b84b' : COLORS[level]!
    ctx.fillText(disturbed ? CODE[Math.floor(chanceAt(i + 0.5, beat) * CODE.length)]! : RAMP[level]!, x, y)
  })
}

/** Eases the turn: slow while the lion faces you, quick while it stands edge-on. */
export const linger = (turn: number) => turn - 0.3 * Math.sin(turn) - 0.25 * Math.sin(2 * turn)

type Lion = { cx: number; cy: number; size: number; turn: number; font: string; touches?: Touch[]; beat?: number; noise?: number }

/** Draws the YN lion as a thick cut-out turning in text characters. */
export function drawLion(ctx: CanvasRenderingContext2D, { cx, cy, size, turn, font, touches = [], beat = 0, noise = 0 }: Lion) {
  const columns = Math.ceil(size / CELL_W)
  const rows = Math.ceil(size / CELL_H)
  const step = Math.floor((turn / (Math.PI * 2)) * PHASES)
  const grid = glyphs(size, columns, rows, ((step % PHASES) + PHASES) % PHASES)
  drawGlyphs(ctx, grid, columns, rows, cx, cy, font, touches, beat, noise)
}
