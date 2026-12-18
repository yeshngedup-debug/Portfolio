import { LION } from '@/components/logo'
import { CELL_H, CELL_W, RAMP, drawGlyphs, drawProjector } from './ascii-stack'

const MASK = 256 // the lion is traced onto a grid this many pixels a side
const DEPTH = 0.055 // half the thickness of the cut-out, as a share of its height
const PHASES = 120 // steps in a full turn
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

/** The costly shading is done once for each step of the turn and size, and reused. */
const shaded = new Map<string, Int8Array[]>()

function glyphs(size: number, columns: number, rows: number, phase: number) {
  const key = size.toFixed(1)
  let phases = shaded.get(key)
  if (!phases) {
    // sizes left over from resizing the window are dropped, oldest first
    if (shaded.size > 1) shaded.delete(shaded.keys().next().value!)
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

type Lion = { cx: number; cy: number; floor: number; scale: number; turn: number; t: number; font: string }

/** Draws the YN lion as a thick cut-out turning in text characters, in the light of a projector at `floor`. */
export function drawLion(ctx: CanvasRenderingContext2D, { cx, cy, floor, scale, turn, t, font }: Lion) {
  const size = scale * 2.9
  drawProjector(ctx, cx, floor, cy - size * 0.62, scale)
  const columns = Math.ceil(size / CELL_W)
  const rows = Math.ceil(size / CELL_H)
  const step = Math.floor((turn / (Math.PI * 2)) * PHASES)
  const grid = glyphs(size, columns, rows, ((step % PHASES) + PHASES) % PHASES)
  drawGlyphs(ctx, grid, columns, rows, cx, cy, size * 0.42, t, font)
}
