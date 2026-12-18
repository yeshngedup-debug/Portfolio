export const RAMP = '.:-=+*#%@'
const DISKS = [-0.62, 0, 0.62]
const DISK_HEIGHT = 0.24
const TILT = 0.46
const COS_TILT = Math.cos(TILT)
const SIN_TILT = Math.sin(TILT)
const SLOT_ANGLE = (2 * Math.PI) / 5

/** Distance from a point to a turning stack of database disks, each with slots cut around its rim. */
function distance(x: number, y: number, z: number, spin: number) {
  const ty = y * COS_TILT - z * SIN_TILT
  const tz = y * SIN_TILT + z * COS_TILT
  const radius = Math.hypot(x, tz)
  const turned = Math.atan2(x, tz) + spin
  const angle = turned - SLOT_ANGLE * Math.round(turned / SLOT_ANGLE)
  const across = radius * Math.sin(angle)

  let nearest = Infinity
  for (const center of DISKS) {
    const dy = ty - center
    const outR = radius - 1
    const outY = Math.abs(dy) - DISK_HEIGHT
    const disk = Math.min(Math.max(outR, outY), 0) + Math.hypot(Math.max(outR, 0), Math.max(outY, 0))
    const slot = Math.max(Math.abs(across) - 0.3, Math.abs(dy) - 0.07, 0.8 - radius)
    nearest = Math.min(nearest, Math.max(disk, -slot))
  }
  return nearest
}

/** Brightness from 0 to 1 where a straight-on ray meets the stack, or -1 if it misses. */
function shade(x: number, y: number, spin: number) {
  let z = -1.9
  for (let step = 0; step < 36 && z < 1.9; step++) {
    const d = distance(x, y, z, spin)
    if (d < 0.012) {
      const e = 0.02
      const nx = distance(x + e, y, z, spin) - d
      const ny = distance(x, y + e, z, spin) - d
      const nz = distance(x, y, z + e, spin) - d
      const length = Math.hypot(nx, ny, nz) || 1
      return Math.max(0.06, (-0.6 * nx + 0.42 * ny - 0.5 * nz) / length)
    }
    z += d * 0.85
  }
  return -1
}

export const CELL_W = 5
export const CELL_H = 8
const PHASES = 48
const COLORS = [...RAMP].map((_, i) => `rgb(255 255 255 / ${0.34 + (i / RAMP.length) * 0.6})`)

/**
 * The stack looks the same every fifth of a turn, so the costly shading is done once for
 * each of 48 steps and reused. The greeting card and the console each keep their own size.
 */
const shaded = new Map<string, Int8Array[]>()

function glyphs(scale: number, columns: number, rows: number, phase: number) {
  const key = scale.toFixed(1)
  let phases = shaded.get(key)
  if (!phases) {
    // sizes left over from resizing the window are dropped, oldest first
    if (shaded.size > 2) shaded.delete(shaded.keys().next().value!)
    phases = []
    shaded.set(key, phases)
  }
  return (phases[phase] ??= Int8Array.from({ length: columns * rows }, (_, i) => {
    const x = ((i % columns) - (columns - 1) / 2) * CELL_W
    const y = ((rows - 1) / 2 - Math.floor(i / columns)) * CELL_H
    const light = shade(x / scale, y / scale, (phase / PHASES) * SLOT_ANGLE)
    return light < 0 ? -1 : Math.min(RAMP.length - 1, Math.floor(light * RAMP.length))
  }))
}

type Stack = { cx: number; cy: number; floor: number; scale: number; turn: number; t: number; font: string }

/** Height of each disk's middle above the centre of the stack, top disk first, in units of `scale`. */
export const DISK_OFFSETS = [...DISKS].reverse().map((center) => center * COS_TILT)

/** The rings on the floor and the beam of light that the turning shapes stand in. */
export function drawProjector(ctx: CanvasRenderingContext2D, cx: number, floor: number, top: number, scale: number) {
  ctx.lineWidth = 1
  ctx.strokeStyle = 'rgb(255 255 255 / .28)'
  for (const ring of [0.95, 1.25, 1.4]) {
    ctx.beginPath()
    ctx.ellipse(cx, floor, scale * ring, scale * ring * 0.13, 0, 0, Math.PI * 2)
    ctx.stroke()
  }
  const light = ctx.createLinearGradient(0, floor, 0, top)
  light.addColorStop(0, 'rgb(255 255 255 / .11)')
  light.addColorStop(1, 'rgb(255 255 255 / 0)')
  ctx.fillStyle = light
  ctx.beginPath()
  ctx.moveTo(cx - scale * 0.95, floor)
  ctx.lineTo(cx - scale * 1.4, top)
  ctx.lineTo(cx + scale * 1.4, top)
  ctx.lineTo(cx + scale * 0.95, floor)
  ctx.fill()
}

/** Writes a grid of brightness levels as characters, with a gold line sweeping up and down through it. */
export function drawGlyphs(ctx: CanvasRenderingContext2D, grid: Int8Array, columns: number, rows: number, cx: number, cy: number, sweep: number, t: number, font: string) {
  const scan = cy + Math.sin(t * 0.9) * sweep
  ctx.font = `600 8px ${font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  grid.forEach((level, i) => {
    if (level < 0) return
    const x = cx + ((i % columns) - (columns - 1) / 2) * CELL_W
    const y = cy + (Math.floor(i / columns) - (rows - 1) / 2) * CELL_H
    ctx.fillStyle = Math.abs(y - scan) < CELL_H / 2 ? '#f2b84b' : COLORS[level]!
    ctx.fillText(RAMP[level]!, x, y)
  })
}

/** Draws the turning stack in text characters, standing in the light of a projector at `floor`. */
export function drawStack(ctx: CanvasRenderingContext2D, { cx, cy, floor, scale, turn, t, font }: Stack) {
  drawProjector(ctx, cx, floor, cy - scale * 1.75, scale)
  const columns = Math.ceil((scale * 2.2) / CELL_W)
  const rows = Math.ceil((scale * 3) / CELL_H)
  const step = Math.floor((turn / SLOT_ANGLE) * PHASES)
  const grid = glyphs(scale, columns, rows, ((step % PHASES) + PHASES) % PHASES)
  drawGlyphs(ctx, grid, columns, rows, cx, cy, scale * 1.2, t, font)
}
