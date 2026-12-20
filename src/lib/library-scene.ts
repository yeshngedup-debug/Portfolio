import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { makeOrnament, type OrnamentKind } from './book-ornaments'
import { paint, release, roomLight } from './three-kit'
import type { Scene } from './use-scene'

/** `lines` are on the left page. On the right one its ornament stands up, or a photo lies whole. */
export type Volume = { title: string; by: string; lines: string[]; photo?: string; cover: string; spine: string; spineInk: string; ink: string; ornament: OrnamentKind }

const { clamp, damp, degToRad, lerp } = THREE.MathUtils
// A book is built one unit wide, in the proportions of the flat `.book` in globals.css. It turns about the fold at x = 0.
const H = 1 / 0.68
const D = 0.24
const BOARD = 0.034
const LIP = 0.014 // how far the boards reach past the pages
const PAGE = 1 - LIP
const TALL = H - LIP * 2
const BEND = degToRad(48) // half the curve of the spine
const ROUND = D / 2 / Math.sin(BEND)
const HAIR = 0.003
const REST = degToRad(34) // how books stand on the shelf
const LECTERN = -0.36 // how far an open one lies back
const CUTS = 24 // pieces of a page that turns
const LEAVES = 3
const TRIP = 1.5 // seconds from the shelf to lying open
const DISTANCE = 2200
const PAPER = '#fbf5e6'
const INK = '#1d1912'

const ease = (t: number) => t * t * (3 - 2 * t)
const part = (value: number, from: number, to: number) => ease(clamp((value - from) / (to - from), 0, 1))
/** Goes a little too far, then settles. */
const spring = (t: number) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2
/** The pages sink into the fold. */
const dip = (x: number) => -0.05 * Math.exp(-x / 0.07)

function wrap(ctx: CanvasRenderingContext2D, text: string, width: number) {
  const lines: string[] = []
  for (const word of text.split(' ')) {
    const joined = lines.length ? `${lines.at(-1)} ${word}` : word
    if (lines.length && ctx.measureText(joined).width <= width) lines[lines.length - 1] = joined
    else lines.push(word)
  }
  return lines
}

function paintCover(book: Volume, font: string) {
  const w = 560
  const h = Math.round(w * H)
  const pad = w * 0.09
  return paint(w, h, (ctx) => {
    ctx.fillStyle = book.cover
    ctx.fillRect(0, 0, w, h)
    // the groove where the cover folds
    const groove = ctx.createLinearGradient(0, 0, w * 0.07, 0)
    groove.addColorStop(0, 'rgb(0 0 0 / 0.3)')
    groove.addColorStop(1, 'rgb(0 0 0 / 0)')
    ctx.fillStyle = groove
    ctx.fillRect(0, 0, w * 0.07, h)
    const size = w * 0.15
    ctx.fillStyle = book.ink
    ctx.textBaseline = 'top'
    ctx.font = `400 ${size}px ${font}`
    wrap(ctx, book.title, w - pad * 2).forEach((line, i) => ctx.fillText(line, pad, pad + i * size, w - pad * 2))
    ctx.font = `400 ${w * 0.058}px ${font}`
    ctx.fillText(book.by, pad, h - pad - w * 0.058, w - pad * 2)
  })
}

function paintSpine(book: Volume, font: string) {
  const w = 140
  const h = Math.round((w / D) * H)
  return paint(w, h, (ctx) => {
    ctx.fillStyle = book.spine
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = book.spineInk
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.translate(w / 2, h / 2 + 24)
    ctx.rotate(Math.PI / 2)
    ctx.font = `400 70px ${font}`
    ctx.fillText(book.title, 0, 0, h - 190)
  })
}

/** A page, darker towards the fold. `fold` is the side it is on. */
function paintPage(fold: 'left' | 'right', draw?: (ctx: CanvasRenderingContext2D, w: number, h: number) => void) {
  const w = 900
  const h = Math.round((w * TALL) / PAGE)
  return paint(w, h, (ctx) => {
    ctx.fillStyle = PAPER
    ctx.fillRect(0, 0, w, h)
    draw?.(ctx, w, h)
    const [from, to] = fold === 'left' ? [0, w * 0.2] : [w, w * 0.8]
    const shade = ctx.createLinearGradient(from, 0, to, 0)
    shade.addColorStop(0, 'rgb(90 66 30 / 0.4)')
    shade.addColorStop(0.35, 'rgb(90 66 30 / 0.12)')
    shade.addColorStop(1, 'rgb(90 66 30 / 0)')
    ctx.fillStyle = shade
    ctx.fillRect(0, 0, w, h)
  })
}

/** What is inside, as large as the page allows. */
const paintLines = ({ lines, title }: Volume, font: string) =>
  paintPage('right', (ctx, w, h) => {
    const pad = 84
    ctx.fillStyle = INK
    ctx.textBaseline = 'top'
    const set = (size: number) => {
      ctx.font = `500 ${size}px ${font}`
      ctx.letterSpacing = `${-size * 0.035}px`
      return lines.map((line) => wrap(ctx, line, w - pad * 2 - 30))
    }
    const height = (size: number, rows: string[][]) => rows.reduce((sum, row) => sum + row.length * size * 1.02 + size * 0.7, 0)
    let size = 118
    let rows = set(size)
    while (size > 40 && (height(size, rows) > h - 300 || rows.flat().some((row) => ctx.measureText(row).width > w - pad * 2 - 30))) rows = set((size -= 4))
    let y = pad
    rows.forEach((row, i) => {
      if (i) {
        ctx.globalAlpha = 0.28
        ctx.fillRect(pad, y - size * 0.36, w - pad * 2 - 30, 3)
        ctx.globalAlpha = 1
      }
      for (const line of row) {
        ctx.fillText(line, pad, y)
        y += size * 1.02
      }
      y += size * 0.7
    })
    ctx.letterSpacing = '0px'
    ctx.globalAlpha = 0.65
    ctx.font = `400 38px ${font}`
    ctx.fillText(title, pad, h - pad - 38, w - pad * 2)
    ctx.globalAlpha = 1
  })

/** Woven book cloth, as heights. */
function paintWeave() {
  const texture = paint(64, 64, (ctx) => {
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        ctx.fillStyle = (x + y) % 2 ? '#b8b8b8' : '#6a6a6a'
        ctx.fillRect(x * 4, y * 4, 4, 4)
      }
    }
  })
  texture.colorSpace = THREE.NoColorSpace
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(6, 9)
  return texture
}

/** The cut edges of the pages. */
function paintEdges() {
  const texture = paint(16, 128, (ctx) => {
    ctx.fillStyle = '#f2e9d3'
    ctx.fillRect(0, 0, 16, 128)
    for (let y = 1; y < 128; y += 4) {
      ctx.fillStyle = `rgb(120 95 60 / ${0.16 + ((y * 7) % 5) * 0.05})`
      ctx.fillRect(0, y, 16, 1.5)
    }
  })
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(1, 9)
  return texture
}

/** Long grain, for the shelf. */
function paintWood() {
  const texture = paint(1024, 128, (ctx) => {
    ctx.fillStyle = '#b98551'
    ctx.fillRect(0, 0, 1024, 128)
    for (let i = 0; i < 70; i++) {
      const y = (i * 37) % 128
      ctx.strokeStyle = `rgb(84 48 20 / ${0.05 + ((i * 13) % 10) * 0.012})`
      ctx.lineWidth = 1 + (i % 3)
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.bezierCurveTo(340, y + Math.sin(i) * 9, 680, y - Math.cos(i) * 9, 1024, y)
      ctx.stroke()
    }
  })
  texture.wrapS = THREE.RepeatWrapping
  return texture
}

/** Half of the pages, lying from the fold to the right with their top at z = 0. */
function halfPages() {
  const outline = new THREE.Shape()
  const under = D / 2 - BOARD
  outline.moveTo(0, under).lineTo(PAGE, under).lineTo(PAGE, 0)
  for (let i = 16; i >= 0; i--) outline.lineTo((i / 16) ** 2 * 0.5, -dip((i / 16) ** 2 * 0.5))
  return new THREE.ExtrudeGeometry(outline, { depth: TALL, bevelEnabled: false }).rotateX(-Math.PI / 2).translate(0, -TALL / 2, 0)
}

/** The printed side of half the pages. The left one is read once its half has turned over. */
function pageFace(left: boolean) {
  const geometry = new THREE.PlaneGeometry(PAGE, TALL, 32, 1)
  if (left) geometry.rotateY(Math.PI)
  geometry.translate(PAGE / 2, 0, 0)
  const spots = geometry.getAttribute('position')
  for (let i = 0; i < spots.count; i++) spots.setZ(i, (dip(spots.getX(i)) + HAIR) * (left ? -1 : 1))
  geometry.computeVertexNormals()
  return geometry
}

/** A loose page, bent by `bendLeaf`. */
function leafGeometry() {
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute((CUTS + 1) * 6, 3))
  // read from behind, so it runs the other way
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(Array.from({ length: CUTS + 1 }, (_, i) => [1 - i / CUTS, 0, 1 - i / CUTS, 1]).flat(), 2))
  geometry.setIndex(Array.from({ length: CUTS }, (_, i) => [i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3]).flat())
  return geometry
}
/** `turned` is 0 on the right and 1 on the left. The edge trails behind. */
function bendLeaf(geometry: THREE.BufferGeometry, turned: number, above: number) {
  const spots = geometry.getAttribute('position')
  const bend = Math.sin(turned * Math.PI) * 1.1
  const step = PAGE / CUTS
  let [x, z] = [0, 0]
  for (let i = 0; i <= CUTS; i++) {
    const angle = turned * Math.PI - bend * (i / CUTS) ** 1.4 + bend * 0.25
    if (i) {
      x += Math.cos(angle) * step
      z += Math.sin(angle) * step
    }
    const low = Math.max(z, dip(Math.abs(x))) + above
    spots.setXYZ(i * 2, x, -TALL / 2, low)
    spots.setXYZ(i * 2 + 1, x, TALL / 2, low)
  }
  spots.needsUpdate = true
  geometry.computeVertexNormals()
}

export type LibraryScene = Scene & {
  /** Where scrolling has it: 1.5 is halfway from the second book to the third. Null gives it back to `choose`. */
  walk: (place: number | null) => void
}

/**
 * A shelf with a book over every `.book` in `host`, and one of them open where `.reading-spot` is. A
 * book comes off the shelf, its pages turn, and what it is about stands up from the paper. The page keeps the
 * layout, the clicks and the keyboard. It draws only while something moves. Throws when the browser has no WebGL.
 */
export async function createLibraryScene(host: HTMLElement, books: Volume[], onLost: () => void): Promise<LibraryScene> {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  const { domElement: canvas } = renderer
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.toneMapping = THREE.NeutralToneMapping
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  canvas.className = 'book-canvas'
  canvas.setAttribute('aria-hidden', 'true')

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(20, 1, 400, 4000)
  camera.position.z = DISTANCE
  const environment = roomLight(renderer)
  scene.environment = environment.texture
  scene.environmentIntensity = 0.55
  const sun = new THREE.DirectionalLight('#fff6e8', 1.7)
  sun.position.set(-500, 900, 1300)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.normalBias = 1.2
  sun.shadow.radius = 6
  const rim = new THREE.DirectionalLight('#ffd9a8', 0.8)
  rim.position.set(700, 900, -500)
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(6000, 4000), new THREE.ShadowMaterial({ opacity: 0.13 }))
  const board = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ map: paintWood(), roughness: 0.55 }))
  scene.add(sun, rim, wall, board)

  const font = getComputedStyle(host).getPropertyValue('--sans') || 'sans-serif'
  // a texture is painted once, so the font has to be there first
  await Promise.allSettled([document.fonts.load(`400 20px ${font}`), document.fonts.load(`500 20px ${font}`)])

  const weave = paintWeave()
  const cloth = (color: string, map: THREE.Texture | null = null) => new THREE.MeshPhysicalMaterial({ color, map, roughness: 0.74, bumpMap: weave, bumpScale: 0.25 })
  const paper = (map: THREE.Texture | null, side: THREE.Side = THREE.FrontSide) =>
    new THREE.MeshStandardMaterial({ color: map ? '#ffffff' : PAPER, map, roughness: 0.95, envMapIntensity: 0.8, side })
  const metal = new THREE.MeshStandardMaterial({ color: '#ffc65c', metalness: 1, roughness: 0.3, envMap: environment.texture, envMapIntensity: 1.9 })
  const edges = new THREE.MeshStandardMaterial({ map: paintEdges(), roughness: 0.95 })
  const boardGeometry = new RoundedBoxGeometry(1, H, BOARD, 4, 0.012)
  const curve = [Math.PI * 1.5 - BEND, BEND * 2] as const
  const spineGeometry = new THREE.CylinderGeometry(ROUND, ROUND, H, 28, 1, false, ...curve)
  const bandGeometry = new THREE.CylinderGeometry(ROUND + 0.006, ROUND + 0.006, 0.012, 28, 1, false, ...curve)
  const pages = halfPages()
  const coverFace = new THREE.PlaneGeometry(0.98, H - 0.02)
  const faces = [pageFace(true), pageFace(false)]
  const blank = { left: paintPage('right'), right: paintPage('left') }

  const boxes = [...host.querySelectorAll<HTMLElement>('.book')].slice(0, books.length)
  const spotBox = host.querySelector<HTMLElement>('.reading-spot')!
  const items = boxes.map((box, i) => {
    const book = books[i]!
    const group = new THREE.Group()
    const body = new THREE.Group() // its fold is at x = 0
    group.add(body)
    const covering = cloth(book.cover)

    // the right half stays, the left one swings over
    const back = new THREE.Mesh(boardGeometry, covering)
    back.position.set(0.5, 0, -D / 2 + BOARD / 2)
    const right = new THREE.Mesh(faces[1], paper(blank.right))
    const hinge = new THREE.Group()
    const front = new THREE.Mesh(boardGeometry, covering)
    front.position.set(0.5, 0, D / 2 - BOARD / 2)
    const cover = new THREE.Mesh(coverFace, cloth('#ffffff', paintCover(book, font)))
    cover.position.set(0.5, 0, D / 2 + HAIR)
    const other = new THREE.Mesh(pages, edges)
    other.rotation.x = Math.PI
    const look = { ink: book.ink, spine: book.spine, reflections: environment.texture }
    const badge = makeOrnament(book.ornament, look)
    const award = book.ornament === 'cup' || book.ornament === 'seal' // their titles are longer
    if (award) badge.group.scale.setScalar(0.8)
    badge.group.position.set(0.5, award ? -0.2 : -0.08, badge.group.position.z + D / 2 + HAIR)
    badge.tick(i * 1.9)
    hinge.add(front, cover, other, new THREE.Mesh(faces[0], paper(blank.left)), badge.group)

    const binding = new THREE.Group()
    const bare = cloth(book.spine)
    const bound = new THREE.Group()
    bound.position.x = ROUND * Math.cos(BEND)
    bound.add(new THREE.Mesh(spineGeometry, [cloth('#ffffff', paintSpine(book, font)), bare, bare]))
    for (const y of [H / 2 - 0.06, H / 2 - 0.2, -H / 2 + 0.06]) {
      const band = new THREE.Mesh(bandGeometry, metal)
      band.position.y = y
      bound.add(band)
    }
    binding.add(bound)
    body.add(back, new THREE.Mesh(pages, edges), right, hinge, binding)

    // the last page to turn has the words on its back
    const leaves = Array.from({ length: LEAVES }, (_, n) => {
      const geometry = leafGeometry()
      const leaf = new THREE.Group()
      leaf.add(new THREE.Mesh(geometry, paper(null)), new THREE.Mesh(geometry, paper(n === LEAVES - 1 ? paintLines(book, font) : null, THREE.BackSide)))
      body.add(leaf)
      return { geometry, leaf }
    })

    // and this stands up from the right page
    const figure = makeOrnament(book.ornament, look)
    const stand = new THREE.Group()
    stand.position.set(PAGE / 2 + 0.02, 0.02, HAIR)
    stand.add(figure.group)
    if (!book.photo) body.add(stand)

    scene.add(group)
    group.traverse((object) => {
      object.castShadow = true
      object.receiveShadow = true
    })
    return { box, book, group, body, hinge, binding, leaves, right, badge, figure, stand, x: 0, y: 0, size: 1, near: 0, lift: 0, active: false, drawn: -1 }
  })
  wall.receiveShadow = board.receiveShadow = board.castShadow = true

  const open = { x: 0, y: 0, size: 100 }
  const size = { w: 0, h: 0 }
  const look = { x: 0, y: 0, goalX: 0, goalY: 0 }
  let chosen = 0
  let led: number | null = null
  let intro = 0 // the first one is opened while the visitor looks on
  let pace = 0
  let time = 2
  let over = false
  let calm = false
  let onScreen = false
  let gone = false
  let running = false
  let previous = 0

  /** Returns whether anything still moves. */
  const render = (dt: number) => {
    if (!size.w) return false
    const soft = (from: number, to: number, speed: number) => (calm ? to : damp(from, to, speed, dt))
    intro = calm ? 1 : Math.min(1, intro + dt / TRIP)
    look.x = soft(look.x, calm ? 0 : look.goalX, 4)
    look.y = soft(look.y, calm ? 0 : look.goalY, 4)
    let busy = intro < 1 || Math.abs(look.x - look.goalX) + Math.abs(look.y - look.goalY) > 0.004
    items.forEach((item, i) => {
      const goal = led === null ? Number(i === chosen) : clamp(1 - Math.abs(i - led), 0, 1)
      if (calm || led !== null) item.near = goal
      else item.near += clamp(goal - item.near, -dt / TRIP, dt / TRIP)
      item.lift = soft(item.lift, item.active && item.near < 0.3 ? 1 : 0, 9)
      busy ||= item.near !== goal || Math.abs(item.lift - Number(item.active && item.near < 0.3)) > 0.004

      // first off the shelf, then open; back again the other way round
      const near = item.near * intro
      const out = part(near, 0.28, 0.8)
      const wide = part(near, 0.56, 0.93)
      const { group, body, hinge, binding } = item
      const swung = part(wide, 0, 0.72) // the cover lands before the pages do
      group.position.set(
        lerp(item.x, open.x, out),
        lerp(item.y, open.y, out) + Math.sin(out * Math.PI) * open.size * 0.12 + item.lift * item.size * 0.1,
        lerp(0, 150, out) + Math.sin(out * Math.PI) * 130 + item.lift * 60,
      )
      group.rotation.set(
        lerp(0.03 + item.lift * 0.08, LECTERN + look.y * 0.07, out),
        lerp(lerp(REST, degToRad(12), item.lift), look.x * 0.1, out),
        0,
      )
      group.scale.setScalar(lerp(item.size, open.size, out))
      body.position.x = -0.5 * (1 - swung)
      hinge.rotation.y = -swung * Math.PI
      binding.rotation.y = -swung * Math.PI * 0.5
      binding.position.z = -swung * D * 0.5 // it goes under the pages
      item.badge.group.visible = swung < 0.6
      if (wide !== item.drawn) {
        item.drawn = wide
        item.leaves.forEach(({ geometry, leaf }, n) => {
          leaf.visible = wide > 0.02
          if (leaf.visible) bendLeaf(geometry, Math.min(swung, part(wide, 0.16 + n * 0.1, 0.76 + n * 0.11)), HAIR * (n + 2))
        })
      }
      const up = clamp((wide - 0.62) / 0.38, 0, 1)
      item.stand.visible = up > 0
      if (!up) return
      item.stand.scale.setScalar(Math.max(0.001, spring(up)))
      item.stand.rotation.x = lerp(-1.3, 0.16, spring(up))
      item.figure.tick(time)
    })
    // the figure moves while it is looked at, or while the pages do
    const going = !calm && (over || busy)
    pace = calm ? 0 : damp(pace, going ? 1 : 0, 3, dt)
    time += dt * pace
    renderer.render(scene, camera)
    return busy || over || pace > 0.01
  }
  const stop = () => {
    running = false
    renderer.setAnimationLoop(null)
  }
  const wake = () => {
    if (gone) return
    if (calm) {
      stop()
      render(0)
      return
    }
    if (running || !onScreen || document.hidden) return
    running = true
    previous = performance.now()
    renderer.setAnimationLoop((now) => {
      const dt = clamp((now - previous) / 1000, 0, 0.05)
      previous = now
      if (!render(dt)) stop()
    })
  }

  const layout = () => {
    const area = host.getBoundingClientRect()
    if (!area.width || !area.height || gone) return
    size.w = area.width
    size.h = area.height
    renderer.setSize(size.w, size.h)
    // one unit is one CSS pixel where the books stand
    camera.aspect = size.w / size.h
    camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(size.h / 2 / DISTANCE))
    camera.updateProjectionMatrix()
    const centre = (rect: DOMRect) => [rect.left + rect.width / 2 - area.left - size.w / 2, area.top + size.h / 2 - rect.top - rect.height / 2] as const
    let ground = 0
    for (const item of items) {
      const rect = item.box.getBoundingClientRect()
      item.size = rect.width
      ;[item.x, item.y] = centre(rect)
      ground = item.y - rect.height / 2
    }
    const spot = spotBox.getBoundingClientRect()
    ;[open.x, open.y] = centre(spot)
    open.size = Math.min(spot.width / 2.42, spot.height / (H * 1.1))
    const thick = Math.max(7, items[0]!.size * 0.13)
    const deep = items[0]!.size * 1.3
    board.scale.set(size.w + 60, thick, deep)
    board.position.set(0, ground - thick / 2 - 1, 0)
    wall.position.z = -deep * 0.62
    const reach = Math.max(size.w, size.h) * 0.7
    Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 100, far: 4000 })
    sun.shadow.camera.updateProjectionMatrix()
    render(0)
  }

  const cleanups = items.map((item) => {
    const set = (active: boolean) => () => {
      item.active = active
      wake()
    }
    const listeners = { pointerenter: set(true), pointerleave: set(false), focus: () => set(item.box.matches(':focus-visible'))(), blur: set(false) }
    for (const [name, listener] of Object.entries(listeners)) item.box.addEventListener(name, listener)
    return () => {
      for (const [name, listener] of Object.entries(listeners)) item.box.removeEventListener(name, listener)
    }
  })
  // the words lie over the canvas, so the room around both is listened to
  const room = host.parentElement!
  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    const area = host.getBoundingClientRect()
    look.goalX = ((event.clientX - area.left) / area.width) * 2 - 1
    look.goalY = ((event.clientY - area.top) / area.height) * 2 - 1
    const spot = spotBox.getBoundingClientRect()
    over = event.clientX > spot.left && event.clientY > spot.top && event.clientX < spot.right && event.clientY < spot.bottom
    wake()
  }
  const onLeave = () => {
    look.goalX = look.goalY = 0
    over = false
    wake()
  }
  const sync = () => (document.hidden ? stop() : wake())
  const resize = new ResizeObserver(layout)
  const visibility = new IntersectionObserver((entries) => {
    onScreen = entries.at(-1)?.isIntersecting ?? false
    if (onScreen) wake()
    else stop()
  })

  const dispose = () => {
    if (gone) return
    gone = true
    stop()
    resize.disconnect()
    visibility.disconnect()
    cleanups.forEach((cleanup) => cleanup())
    room.removeEventListener('pointermove', onMove)
    room.removeEventListener('pointerleave', onLeave)
    document.removeEventListener('visibilitychange', sync)
    canvas.removeEventListener('webglcontextlost', lost)
    delete host.dataset.scene
    canvas.remove()
    environment.dispose()
    release(renderer, scene)
  }
  function lost() {
    dispose()
    onLost()
  }

  canvas.addEventListener('webglcontextlost', lost)
  room.addEventListener('pointermove', onMove)
  room.addEventListener('pointerleave', onLeave)
  document.addEventListener('visibilitychange', sync)
  host.prepend(canvas)
  // hides the flat books, which also puts their boxes square for measuring
  host.dataset.scene = 'on'
  resize.observe(host)
  visibility.observe(host)

  for (const { book, right } of items) {
    if (!book.photo) continue
    const img = new Image()
    img.src = book.photo
    img.decode().then(
      () => {
        if (gone) return
        // whole, never cropped
        right.material.map = paintPage('left', (ctx, w, h) => {
          const fit = Math.min((w - 170) / img.naturalWidth, (h - 170) / img.naturalHeight)
          const [pw, ph] = [img.naturalWidth * fit, img.naturalHeight * fit]
          ctx.drawImage(img, (w - pw) / 2 + 15, (h - ph) / 2, pw, ph)
        })
        wake()
      },
      () => undefined, // without its photo the page stays blank
    )
  }

  return {
    setCalm: (next) => {
      calm = next
      wake()
    },
    choose: (index) => {
      chosen = index
      wake()
    },
    walk: (place) => {
      led = place
      wake()
    },
    dispose,
  }
}
