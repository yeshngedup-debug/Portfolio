import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { makeOrnament, type OrnamentKind } from './book-ornaments'

export type Volume = { title: string; by: string; cover: string; spine: string; spineInk: string; ink: string; ornament: OrnamentKind }
export type BookScene = { setCalm: (calm: boolean) => void; dispose: () => void }

// A book is built one unit wide, in the proportions of the flat `.book` in globals.css, then scaled to its place on the page.
const H = 1 / 0.68
const D = 0.24
const BOARD = 0.034
const LIP = 0.014 // how far the boards reach past the pages
const BEND = THREE.MathUtils.degToRad(48) // half the curve of the spine
const ROUND = D / 2 / Math.sin(BEND)
const TILT = 0.17 // leans towards the reader, so the page tops show
const HAIR = 0.002
const REST = THREE.MathUtils.degToRad(34)
const FACING = THREE.MathUtils.degToRad(8)
const DISTANCE = 2200

function paint(width: number, height: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (ctx) draw(ctx)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

function wrap(ctx: CanvasRenderingContext2D, text: string, width: number, most: number) {
  const lines: string[] = []
  for (const word of text.split(' ')) {
    const joined = lines.length ? `${lines.at(-1)} ${word}` : word
    if (lines.length && ctx.measureText(joined).width <= width) lines[lines.length - 1] = joined
    else lines.push(word)
  }
  return lines.length > most ? [...lines.slice(0, most - 1), `${lines[most - 1]}…`] : lines
}

function paintCover(book: Volume, serif: string, sans: string, photo: HTMLImageElement | null) {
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
    ctx.font = `400 ${size}px ${serif}`
    const lines = wrap(ctx, book.title, w - pad * 2, 3)
    lines.forEach((line, i) => ctx.fillText(line, pad, pad + i * size))
    ctx.font = `400 ${w * 0.058}px ${sans}`
    ctx.fillText(book.by, pad, h - pad - w * 0.058, w - pad * 2)

    if (!photo) return
    const top = pad + lines.length * size + w * 0.06
    const room = { w: w - pad * 2, h: h - pad - w * 0.12 - top }
    const fit = Math.min(room.w / photo.naturalWidth, room.h / photo.naturalHeight)
    const pw = photo.naturalWidth * fit
    const ph = photo.naturalHeight * fit
    ctx.shadowColor = 'rgb(0 0 0 / 0.35)'
    ctx.shadowBlur = 18
    ctx.shadowOffsetY = 8
    ctx.drawImage(photo, (w - pw) / 2, top + (room.h - ph) / 2, pw, ph)
  })
}

function paintSpine(book: Volume, number: number, serif: string, mono: string) {
  const w = 140
  const h = Math.round((w / D) * H)
  return paint(w, h, (ctx) => {
    ctx.fillStyle = book.spine
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = book.spineInk
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = `500 34px ${mono}`
    ctx.fillText(String(number).padStart(2, '0'), w / 2, 48)
    ctx.translate(w / 2, h / 2 + 24)
    ctx.rotate(Math.PI / 2)
    ctx.font = `400 70px ${serif}`
    const room = h - 190
    let title = book.title
    while (ctx.measureText(title).width > room && title.includes(' ')) title = `${title.slice(0, title.lastIndexOf(' '))}…`
    ctx.fillText(title, 0, 0, room)
  })
}

/** Fades from dark to nothing: the soft shadow a book leaves on the shelf. */
const paintShadow = () =>
  paint(128, 128, (ctx) => {
    const fade = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
    fade.addColorStop(0, 'rgb(0 0 0 / 0.38)')
    fade.addColorStop(0.5, 'rgb(0 0 0 / 0.14)')
    fade.addColorStop(1, 'rgb(0 0 0 / 0)')
    ctx.fillStyle = fade
    ctx.fillRect(0, 0, 128, 128)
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
  texture.anisotropy = 16
  return texture
}

/** The cut edges of the pages. */
const paintPages = () =>
  paint(64, 128, (ctx) => {
    ctx.fillStyle = '#f5edda'
    ctx.fillRect(0, 0, 64, 128)
    for (let y = 1; y < 128; y += 4) {
      ctx.fillStyle = `rgb(120 95 60 / ${0.16 + ((y * 7) % 5) * 0.05})`
      ctx.fillRect(0, y, 64, 1.5)
    }
  })

/** Quick at first, then settling. */
const settle = (value: number) => 1 - (1 - value) ** 4

/**
 * Draws a 3D book over every `.book` in `host`. The page keeps the layout, the clicks and the
 * keyboard; this only follows the boxes it finds. Throws when the browser has no WebGL.
 */
export async function createBookScene(host: HTMLElement, books: Volume[], onLost: () => void): Promise<BookScene> {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  const { domElement: canvas } = renderer
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.toneMapping = THREE.NeutralToneMapping
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  canvas.className = 'book-canvas'

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(20, 1, 400, 4000)
  camera.position.z = DISTANCE
  const pmrem = new THREE.PMREMGenerator(renderer)
  const room = new RoomEnvironment()
  const environment = pmrem.fromScene(room, 0.04)
  room.dispose()
  pmrem.dispose()
  scene.environment = environment.texture
  scene.environmentIntensity = 0.7
  const sun = new THREE.DirectionalLight('#fff6e8', 1.35)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.normalBias = 1.2
  sun.shadow.radius = 5
  const shelf = new THREE.Group()
  // a cool fill opens the shadows, a warm rim draws the far edges
  const fill = new THREE.DirectionalLight('#dfe8ff', 0.5)
  fill.position.set(-900, 200, 900)
  const rim = new THREE.DirectionalLight('#ffd9a8', 0.9)
  rim.position.set(700, 900, -500)
  scene.add(sun, fill, rim, shelf)

  const styles = getComputedStyle(host)
  const [serif = 'serif', sans = 'sans-serif', mono = 'monospace'] = ['--serif', '--sans', '--mono'].map((name) => styles.getPropertyValue(name))
  // a texture is painted once, so the fonts have to be there first
  await Promise.allSettled([document.fonts.load(`20px ${serif}`), document.fonts.load(`20px ${sans}`), document.fonts.load(`500 20px ${mono}`)])

  const weave = paintWeave()
  const cloth = (color: string, map: THREE.Texture | null = null) =>
    new THREE.MeshPhysicalMaterial({ color, map, roughness: 0.74, bumpMap: weave, bumpScale: 0.25, sheen: 0.08, sheenRoughness: 0.6, sheenColor: new THREE.Color('#ffffff') })
  const metal = new THREE.MeshStandardMaterial({ color: '#ffc65c', metalness: 1, roughness: 0.3, envMap: environment.texture, envMapIntensity: 1.9 })
  const leaves = new THREE.MeshStandardMaterial({ map: paintPages(), roughness: 0.95 })
  const boardGeometry = new RoundedBoxGeometry(1, H, BOARD, 4, 0.012)
  const curve = [Math.PI * 1.5 - BEND, BEND * 2] as const
  const spineGeometry = new THREE.CylinderGeometry(ROUND, ROUND, H, 28, 1, false, ...curve)
  const bandGeometry = new THREE.CylinderGeometry(ROUND + 0.006, ROUND + 0.006, 0.012, 28, 1, false, ...curve)
  const pagesGeometry = new THREE.BoxGeometry(D - BOARD * 2, H - LIP * 2, 1 - LIP * 2).rotateY(Math.PI / 2)
  const markGeometry = new THREE.PlaneGeometry(0.06, 0.2)
  const coverFace = new THREE.PlaneGeometry(0.98, H - 0.02)
  const shadowFace = new THREE.PlaneGeometry(1.7, 0.3)
  const shadowMap = paintShadow()

  const items = [...host.querySelectorAll<HTMLElement>('.book')].slice(0, books.length).map((box, i) => {
    const book = books[i]!
    const group = new THREE.Group()
    const body = new THREE.Group()
    body.position.z = -D / 2
    const covering = cloth(book.cover)
    const back = new THREE.Mesh(boardGeometry, covering)
    back.position.z = -D / 2 + BOARD / 2
    const pages = new THREE.Mesh(pagesGeometry, leaves)
    const binding = new THREE.Group()
    binding.position.x = -0.5 + ROUND * Math.cos(BEND)
    const bare = cloth(book.spine)
    binding.add(new THREE.Mesh(spineGeometry, [cloth('#ffffff', paintSpine(book, i + 1, serif, mono)), bare, bare]))
    for (const y of [H / 2 - 0.06, H / 2 - 0.2, -H / 2 + 0.06]) {
      const band = new THREE.Mesh(bandGeometry, metal)
      band.position.y = y
      binding.add(band)
    }
    const mark = new THREE.Mesh(markGeometry, new THREE.MeshStandardMaterial({ color: book.spine, roughness: 0.6, side: THREE.DoubleSide }))
    mark.position.set(0.22, -H / 2 - 0.02, 0)

    // the front board swings on the spine
    const hinge = new THREE.Group()
    hinge.position.set(-0.5, 0, D / 2 - BOARD / 2)
    const front = new THREE.Mesh(boardGeometry, covering)
    front.position.x = 0.5
    const face = cloth('#ffffff', paintCover(book, serif, sans, null))
    const cover = new THREE.Mesh(coverFace, face)
    cover.position.set(0.5, 0, BOARD / 2 + HAIR)
    const ornament = makeOrnament(book.ornament, { ink: book.ink, spine: book.spine, reflections: environment.texture })
    hinge.add(front, cover, ornament.group)
    body.add(back, pages, binding, mark, hinge)

    const ground = new THREE.Mesh(shadowFace, new THREE.MeshBasicMaterial({ map: shadowMap, transparent: true, depthWrite: false, toneMapped: false }))
    ground.renderOrder = -1
    group.add(body)
    group.traverse((object) => {
      object.castShadow = true
      object.receiveShadow = true
    })
    shelf.add(ground, group)

    const img = box.querySelector('img')
    // a photo takes the middle of the cover, so the ornament moves to its corner
    const stand = ornament.group.position.z + BOARD / 2 + HAIR
    ornament.group.position.set(img ? 0.76 : 0.5, img ? -0.46 : -0.08, img ? stand * 0.5 : stand)
    ornament.group.scale.setScalar(img ? 0.5 : 1)
    return { box, img, book, group, hinge, face, ornament, mark, ground, x: 0, y: 0, size: 1, active: false, born: 0, turn: REST, lift: 0, open: 0 }
  })

  const pointer = { x: 0, y: 0 }
  const look = { x: 0, y: 0 }
  let calm = false
  let onScreen = false
  let gone = false
  let previous = 0

  const render = (now: number, dt: number) => {
    const ease = (from: number, to: number, speed: number) => (calm ? to : THREE.MathUtils.damp(from, to, speed, dt))
    const t = calm ? 0 : now / 1000
    look.x = ease(look.x, calm ? 0 : pointer.x, 4)
    look.y = ease(look.y, calm ? 0 : pointer.y, 4)
    sun.position.set(450 + look.x * 700, 700 - look.y * 400, 1300)
    items.forEach((item, i) => {
      item.born = calm ? 1 : Math.min(1, item.born + dt / 1.5)
      const arrival = settle(THREE.MathUtils.clamp(item.born * 1.4 - i * 0.13, 0, 1))
      const sway = item.active ? 0 : Math.sin(t * 0.8 + i * 1.7) * 0.05 + look.x * 0.12
      item.turn = ease(item.turn, (item.active ? FACING : REST) + sway, 7)
      item.lift = ease(item.lift, item.active ? 1 : 0, 7)
      item.open = ease(item.open, item.active ? 0.3 : 0, 6)
      const bob = Math.sin(t * 1.1 + i * 1.3) * item.size * 0.014
      item.group.position.set(item.x, item.y + bob + item.lift * item.size * 0.03 - (1 - arrival) * item.size, item.lift * 110)
      item.group.rotation.set(TILT * (1 - item.lift * 0.75) + look.y * 0.05, item.turn + (1 - arrival) * Math.PI * 1.2, 0)
      item.group.scale.setScalar(item.size * Math.max(arrival, 0.001))
      item.hinge.rotation.y = -item.open
      item.ornament.tick(t + i * 1.9)
      item.mark.rotation.x = Math.sin(t * 1.3 + i) * 0.25
      item.ground.position.set(item.x, item.y - (H / 2 + 0.07) * item.size, -0.2 * item.size)
      item.ground.scale.setScalar(item.size)
      item.ground.material.opacity = arrival * (1 - item.lift * 0.35)
    })
    renderer.render(scene, camera)
  }
  const still = () => {
    if (calm && !gone) render(0, 0)
  }
  const sync = () => {
    previous = performance.now()
    const run = !gone && !calm && onScreen && !document.hidden
    renderer.setAnimationLoop(
      run
        ? (now) => {
            const dt = THREE.MathUtils.clamp((now - previous) / 1000, 0, 0.1)
            previous = now
            render(now, dt)
          }
        : null,
    )
    still()
  }

  const layout = () => {
    const area = host.getBoundingClientRect()
    if (!area.width || !area.height) return
    renderer.setSize(area.width, area.height)
    // at this angle one unit is one CSS pixel where the books stand
    camera.aspect = area.width / area.height
    camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(area.height / 2 / DISTANCE))
    camera.updateProjectionMatrix()
    const reach = Math.max(area.width, area.height) * 0.75
    Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 100, far: 4000 })
    sun.shadow.camera.updateProjectionMatrix()
    for (const item of items) {
      const rect = item.box.getBoundingClientRect()
      item.size = rect.width
      item.x = rect.left + rect.width / 2 - area.left - area.width / 2
      item.y = area.top + area.height / 2 - rect.top - rect.height / 2
    }
    if (!gone) render(performance.now(), 0)
  }

  const cleanups = items.map((item) => {
    const set = (active: boolean) => () => {
      item.active = active
      still()
    }
    const listeners = { pointerenter: set(true), pointerleave: set(false), focus: () => set(item.box.matches(':focus-visible'))(), blur: set(false) }
    for (const [name, listener] of Object.entries(listeners)) item.box.addEventListener(name, listener)
    return () => {
      for (const [name, listener] of Object.entries(listeners)) item.box.removeEventListener(name, listener)
    }
  })
  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    const area = host.getBoundingClientRect()
    pointer.x = ((event.clientX - area.left) / area.width) * 2 - 1
    pointer.y = ((event.clientY - area.top) / area.height) * 2 - 1
  }
  const onLeave = () => {
    pointer.x = 0
    pointer.y = 0
  }
  const resize = new ResizeObserver(layout)
  const visibility = new IntersectionObserver((entries) => {
    onScreen = entries.at(-1)?.isIntersecting ?? false
    sync()
  })

  const dispose = () => {
    if (gone) return
    gone = true
    renderer.setAnimationLoop(null)
    resize.disconnect()
    visibility.disconnect()
    cleanups.forEach((cleanup) => cleanup())
    host.removeEventListener('pointermove', onMove)
    host.removeEventListener('pointerleave', onLeave)
    document.removeEventListener('visibilitychange', sync)
    canvas.removeEventListener('webglcontextlost', lost)
    delete host.dataset.scene
    canvas.remove()
    scene.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return
      object.geometry.dispose()
      if (object instanceof THREE.InstancedMesh) object.dispose()
      for (const material of [object.material].flat() as THREE.Material[]) {
        for (const value of Object.values(material)) if (value instanceof THREE.Texture) value.dispose()
        material.dispose()
      }
    })
    sun.dispose()
    environment.dispose()
    renderer.dispose()
    // give the context back now: browsers allow only a few at once
    renderer.forceContextLoss()
  }
  function lost() {
    dispose()
    onLost()
  }

  canvas.setAttribute('aria-hidden', 'true')
  canvas.addEventListener('webglcontextlost', lost)
  host.addEventListener('pointermove', onMove)
  host.addEventListener('pointerleave', onLeave)
  document.addEventListener('visibilitychange', sync)
  host.append(canvas)
  // hides the flat books, which also puts their boxes square for measuring
  host.dataset.scene = 'on'
  resize.observe(host)
  visibility.observe(host)

  for (const { img, book, face } of items) {
    if (!img) continue
    img.loading = 'eager'
    img.decode().then(
      () => {
        if (gone) return
        face.map?.dispose()
        face.map = paintCover(book, serif, sans, img)
        still()
      },
      () => undefined, // without its photo the cover keeps its title
    )
  }

  return {
    setCalm: (next) => {
      calm = next
      sync()
    },
    dispose,
  }
}
