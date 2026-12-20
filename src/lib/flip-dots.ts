const ACROSS = 46 // cells over the width or height of a picture
const EDGE = 2 // cells kept free round it
const FLIP = 0.34 // seconds one cell takes
const SPREAD = 0.6 // seconds until the furthest cell starts
const GLOW = 0.5 // seconds a cell stays saffron after it turned
const REACH = 34 // how far round the mouse cells turn over, in pixels
const OFF = [34, 34, 34]
const ON = [243, 243, 243]
const SAFFRON = [242, 184, 75]

/** The path of a logo in a square of 24, or a word where there is none. */
export type Picture = { path: string } | { word: string }
export type FlipDots = {
  show: (picture: Picture) => void
  setCalm: (calm: boolean) => void
  dispose: () => void
}

const mix = (a: number[], b: number[], t: number) => `rgb(${a.map((value, i) => Math.round(value + (b[i]! - value) * t)).join(' ')})`

/**
 * A display of cells that flip between dark and light, like the ones on old buses. A new picture runs over it
 * from the left, and a cell that has just turned is saffron for a moment. Cells under the mouse turn over too.
 * It draws only while a cell moves.
 */
export function createFlipDots(canvas: HTMLCanvasElement): FlipDots {
  const ctx = canvas.getContext('2d')
  if (!ctx) return { show: () => {}, setCalm: () => {}, dispose: () => {} }

  let [cols, rows, pitch, left, top] = [0, 0, 0, 0, 0]
  let from = new Float32Array()
  let to = new Float32Array()
  /** Seconds since a cell began to turn. Below zero it still waits. */
  let age = new Float32Array()
  let picture: Picture | null = null
  let calm = false
  let onScreen = false
  let frame = 0
  let before = 0

  /** How much of each cell the picture covers. */
  const sample = () => {
    const covered = new Float32Array(cols * rows)
    if (!picture || !cols) return covered
    const fine = 4
    const sheet = document.createElement('canvas')
    sheet.width = cols * fine
    sheet.height = rows * fine
    const pen = sheet.getContext('2d', { willReadFrequently: true })!
    const size = (Math.min(cols, rows) - EDGE * 2) * fine
    pen.translate(sheet.width / 2, sheet.height / 2)
    if ('path' in picture) {
      pen.scale(size / 24, size / 24)
      pen.translate(-12, -12)
      pen.fill(new Path2D(picture.path))
    } else {
      pen.font = `600 100px ${getComputedStyle(canvas).fontFamily}`
      pen.font = `600 ${(size / pen.measureText(picture.word).width) * 100}px ${getComputedStyle(canvas).fontFamily}`
      pen.textAlign = 'center'
      pen.textBaseline = 'middle'
      pen.fillText(picture.word, 0, 0)
    }
    const { data } = pen.getImageData(0, 0, sheet.width, sheet.height)
    for (let y = 0; y < sheet.height; y++)
      for (let x = 0; x < sheet.width; x++) covered[Math.floor(y / fine) * cols + Math.floor(x / fine)]! += data[(y * sheet.width + x) * 4 + 3]! / 255 / fine ** 2
    // mostly on or off, with a little between so that curves stay round
    return covered.map((value) => Math.max(0, Math.min(1, (value - 0.22) / 0.5)))
  }

  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    const size = pitch * 0.84
    for (let i = 0; i < age.length; i++) {
      const time = age[i]!
      const turned = Math.max(0, Math.min(1, time / FLIP))
      const tall = Math.max(0.08, Math.abs(Math.cos(turned * Math.PI)))
      const face = turned < 0.5 ? from[i]! : to[i]!
      // only the light side shows that it has just turned
      const fresh = turned < 0.5 ? 0 : face * Math.max(0, 1 - (time - FLIP) / GLOW)
      const x = left + (i % cols) * pitch
      const y = top + Math.floor(i / cols) * pitch
      ctx.fillStyle = fresh > 0 ? mix(ON, SAFFRON, Math.min(1, fresh)) : mix(OFF, ON, face)
      ctx.beginPath()
      ctx.roundRect(x, y + (size * (1 - tall)) / 2, size, size * tall, Math.min(pitch * 0.16, (size * tall) / 2))
      ctx.fill()
    }
  }

  const tick = (now: number) => {
    const passed = Math.min(0.05, (now - before) / 1000)
    before = now
    let busy = false
    for (let i = 0; i < age.length; i++) {
      if (age[i]! >= FLIP + GLOW) continue
      age[i]! += passed
      busy = true
    }
    draw()
    frame = busy ? requestAnimationFrame(tick) : 0
  }
  const wake = () => {
    if (calm) {
      age.fill(FLIP + GLOW)
      return draw()
    }
    if (frame || !onScreen) return
    before = performance.now()
    frame = requestAnimationFrame(tick)
  }

  /** Turns to the picture, the cells on the left first. */
  const turn = () => {
    const next = sample()
    for (let i = 0; i < next.length; i++) {
      const same = Math.abs(next[i]! - to[i]!) < 0.04
      from[i] = age[i]! < FLIP / 2 ? from[i]! : to[i]!
      to[i] = next[i]!
      if (same) continue
      age[i] = -((i % cols) / cols) * SPREAD - Math.random() * 0.08
    }
    wake()
  }

  const layout = () => {
    const { clientWidth: w, clientHeight: h } = canvas
    if (!w || !h) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.round(w * dpr)
    canvas.height = Math.round(h * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    pitch = Math.min(w, h) / (ACROSS + EDGE)
    cols = Math.floor(w / pitch)
    rows = Math.floor(h / pitch)
    left = (w - cols * pitch) / 2 + pitch * 0.08
    top = (h - rows * pitch) / 2 + pitch * 0.08
    to = sample()
    from = to.slice()
    age = new Float32Array(to.length).fill(FLIP + GLOW)
    draw()
  }

  const onMove = (event: PointerEvent) => {
    if (calm || event.pointerType !== 'mouse') return
    const area = canvas.getBoundingClientRect()
    const [x, y] = [event.clientX - area.left - left, event.clientY - area.top - top]
    for (let i = 0; i < age.length; i++) {
      if (age[i]! < FLIP + GLOW * 0.6) continue
      if (Math.hypot((i % cols) * pitch - x, Math.floor(i / cols) * pitch - y) > REACH * Math.random()) continue
      // over and back: the other side shows on the way, the picture stays
      from[i] = 1 - to[i]!
      age[i] = 0
    }
    wake()
  }

  const resize = new ResizeObserver(layout)
  const visibility = new IntersectionObserver((entries) => {
    onScreen = entries.at(-1)?.isIntersecting ?? false
    if (onScreen) return wake()
    cancelAnimationFrame(frame)
    frame = 0
  })
  resize.observe(canvas)
  visibility.observe(canvas)
  canvas.addEventListener('pointermove', onMove)
  layout()

  return {
    show: (next) => {
      picture = next
      turn()
    },
    setCalm: (next) => {
      calm = next
      if (calm) wake()
    },
    dispose: () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      visibility.disconnect()
      canvas.removeEventListener('pointermove', onMove)
    },
  }
}
