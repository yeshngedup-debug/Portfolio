import * as THREE from 'three'
import { LION } from '@/components/logo'
import { paint, release, roomLight } from './three-kit'
import type { Scene } from './use-scene'
import { BAND, REPEAT, weave } from './weave'

export type Badge = { name: string; role: string; place: string }

const { clamp, damp, degToRad, lerp } = THREE.MathUtils
const W = 2.2
const H = 3.1
const THICK = 0.07
const NECK = 0.34 // from the ring of the strap to the top edge of the card
const VIEW = 26
const GRAVITY = 26
const TAP = 6 // how far a press may wander and still be a tap
const CUTS = 30 // pieces of a strap
const BROAD = 0.27 // how wide a strap is
const INK = '#17130a'
const CREAM = '#f3ece0'
const TEXTURE = 1024
const TALL = Math.round((TEXTURE * H) / W)

/** Writes a name over lines, as large as the card allows, and returns where it ends. */
function write(ctx: CanvasRenderingContext2D, text: string, font: string, top: number) {
  const words = text.split(' ')
  ctx.font = `500 100px ${font}`
  const size = Math.min(190, (TEXTURE - 150) / (Math.max(...words.map((word) => ctx.measureText(word).width)) / 100))
  ctx.font = `500 ${size}px ${font}`
  ctx.letterSpacing = `${-size * 0.045}px`
  words.forEach((word, i) => ctx.fillText(word, 70, top + i * size * 0.94))
  ctx.letterSpacing = '0px'
  return top + words.length * size * 0.94
}

function paintFront({ name, role, place }: Badge, font: string) {
  return paint(TEXTURE, TALL, (ctx) => {
    ctx.fillStyle = '#f2b84b'
    ctx.fillRect(0, 0, TEXTURE, TALL)
    ctx.fillStyle = INK
    ctx.save()
    ctx.translate(250, 175)
    ctx.scale(1.28, 1.28)
    ctx.fill(new Path2D(LION), 'evenodd')
    ctx.restore()
    ctx.textBaseline = 'top'
    const end = write(ctx, name, font, 870)
    ctx.font = `500 46px ${font}`
    ctx.fillText(role, 74, end + 30)
    ctx.fillText(place, 74, end + 88)
  })
}

async function paintBack({ name }: Badge, font: string) {
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(name)))
  return paint(TEXTURE, TALL, (ctx) => {
    ctx.fillStyle = '#161617'
    ctx.fillRect(0, 0, TEXTURE, TALL)
    const cell = (TEXTURE - 140) / 16
    for (let i = 0; i < 256; i++) {
      const on = (hash[i >> 3]! >> (7 - (i % 8))) & 1
      const size = on ? cell - 6 : cell * 0.28
      ctx.fillStyle = on ? CREAM : '#6b6b6b'
      ctx.fillRect(70 + ((i % 16) + 0.5) * cell - size / 2, 250 + ((i >> 4) + 0.5) * cell - size / 2, size, size)
    }
    ctx.fillStyle = CREAM
    ctx.textBaseline = 'top'
    ctx.font = `500 62px ${font}`
    ctx.fillText(name, 70, 1195)
    ctx.fillStyle = '#b5b5b5'
    ctx.font = `400 44px ${font}`
    ctx.fillText('The SHA-256 of my name', 70, 1277)
  })
}

/** A piece of strap, along y. */
function paintStrap(woven: number[][]) {
  const stitch = 8
  const across = (BAND + 4) * stitch
  const texture = paint(across, REPEAT * stitch, (ctx) => {
    ctx.fillStyle = '#1b1b1d'
    ctx.fillRect(0, 0, across, 999)
    ctx.fillStyle = CREAM
    ctx.fillRect(4, 0, 5, 999)
    ctx.fillRect(across - 9, 0, 5, 999)
    woven.forEach((row, i) =>
      row.forEach((thread, j) => {
        ctx.globalAlpha = thread * 0.92
        if (thread) ctx.fillRect((i + 2) * stitch, j * stitch, stitch - 1, stitch - 1)
      }),
    )
  })
  texture.wrapT = THREE.RepeatWrapping
  return texture
}

/** The outline of the card, with round corners. */
function cardOutline() {
  const [w, h, r] = [W / 2, H / 2, 0.13]
  const outline = new THREE.Shape()
  outline.moveTo(-w + r, -h).lineTo(w - r, -h).quadraticCurveTo(w, -h, w, -h + r).lineTo(w, h - r).quadraticCurveTo(w, h, w - r, h)
  outline.lineTo(-w + r, h).quadraticCurveTo(-w, h, -w, h - r).lineTo(-w, -h + r).quadraticCurveTo(-w, -h, -w + r, -h)
  return outline
}

/** One printed side, filled by its texture. */
function faceGeometry() {
  const geometry = new THREE.ShapeGeometry(cardOutline(), 12)
  const spots = geometry.getAttribute('position')
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(Array.from({ length: spots.count }, (_, i) => [spots.getX(i) / W + 0.5, spots.getY(i) / H + 0.5]).flat(), 2))
  return geometry
}

type Spring = { value: number; rate: number }
function spring(one: Spring, goal: number, stiff: number, drag: number, dt: number) {
  one.rate += ((goal - one.value) * stiff - one.rate * drag) * dt
  one.value += one.rate * dt
}

/**
 * The badge that everyone at an event wears, on its strap. It can be pulled about and swings back, and
 * a press turns it over. `choose` shows the front (0) or the back (1). It moves only after something
 * happened to it, then hangs still. Throws when the browser has no WebGL.
 */
export async function createBadgeScene(host: HTMLElement, badge: Badge, onTurn: () => void, onLost: () => void): Promise<Scene> {
  const font = getComputedStyle(host).getPropertyValue('--sans') || 'sans-serif'
  await Promise.allSettled([document.fonts.load(`500 20px ${font}`)])
  const woven = await weave(badge.name)
  const maps = [paintFront(badge, font), await paintBack(badge, font)]

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  const { domElement: canvas } = renderer
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.toneMapping = THREE.NeutralToneMapping
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  canvas.className = 'badge-canvas'
  canvas.setAttribute('aria-hidden', 'true')

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(VIEW, 1, 1, 80)
  const environment = roomLight(renderer)
  scene.environment = environment.texture
  scene.environmentIntensity = 0.7
  const sun = new THREE.DirectionalLight('#fff4e2', 2)
  sun.position.set(-3, 5, 7)
  sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
  sun.shadow.normalBias = 0.03
  sun.shadow.radius = 8
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 20 })
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.15 }))
  wall.position.z = -0.45
  scene.add(sun, wall)

  // the card, with a face on both sides, its slot and what goes through it
  const steel = new THREE.MeshStandardMaterial({ color: '#d4d6da', metalness: 1, roughness: 0.26, envMapIntensity: 1.5 })
  const card = new THREE.Group()
  const body = new THREE.Mesh(new THREE.ExtrudeGeometry(cardOutline(), { depth: THICK, bevelEnabled: false, curveSegments: 12 }).translate(0, 0, -THICK / 2), new THREE.MeshStandardMaterial({ color: '#e9e4da', roughness: 0.5 }))
  const flat = faceGeometry()
  const faces = maps.map((map, i) => {
    const face = new THREE.Mesh(flat, new THREE.MeshPhysicalMaterial({ map, roughness: 0.62, specularIntensity: 0.5, envMapIntensity: 0.55, clearcoat: 0.1, clearcoatRoughness: 0.3 }))
    face.position.z = (i ? -1 : 1) * (THICK / 2 + 0.003)
    if (i) face.rotation.y = Math.PI
    return face
  })
  const slot = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.42, 6, 16).rotateZ(Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#0b0b0b', roughness: 0.9 }))
  slot.position.y = H / 2 - 0.19
  const loop = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.028, 12, 40).scale(0.75, 1.25, 1), steel)
  loop.position.y = H / 2 - 0.02
  const clasp = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.12, 6, 18), steel)
  clasp.position.y = H / 2 + NECK - 0.1
  card.add(body, ...faces, slot, loop, clasp)
  card.position.y = -H / 2 - NECK
  const hung = new THREE.Group() // turns about the ring
  hung.add(card)
  scene.add(hung)

  const cloth = new THREE.MeshStandardMaterial({ map: paintStrap(woven), roughness: 0.85, side: THREE.DoubleSide })
  const straps = [-1, 1].map((way) => {
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.Float32BufferAttribute((CUTS + 1) * 6, 3))
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute((CUTS + 1) * 4, 2))
    geometry.setIndex(Array.from({ length: CUTS }, (_, i) => [i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2]).flat())
    const mesh = new THREE.Mesh(geometry, cloth)
    mesh.frustumCulled = false
    scene.add(mesh)
    return { way, geometry }
  })
  scene.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return
    object.castShadow = object !== wall
    object.receiveShadow = true
  })

  const size = { w: 0, h: 0, half: 3 }
  const anchor = new THREE.Vector2(0, 3)
  const rest = new THREE.Vector2(0, 1)
  let length = 2
  const at = new THREE.Vector2(0, 1) // the ring at the end of the strap
  const speed = new THREE.Vector2()
  const lean: Spring = { value: 0, rate: 0 } // sideways
  const turn: Spring = { value: 0, rate: 0 } // over to the other side
  const nod: Spring = { value: 0, rate: 0 } // to and fro
  const look = { x: 0, goal: 0 }
  const pull = new THREE.Vector2()
  const pointer = new THREE.Vector2()
  const spot = new THREE.Vector2()
  const ray = new THREE.Raycaster()
  let side = 0
  let drag: { id: number; from: THREE.Vector2; x: number; y: number; moved: boolean } | null = null
  let calm = false
  let onScreen = false
  let gone = false
  let running = false
  let previous = 0
  let scrolled = window.scrollY

  const pose = () => {
    hung.position.set(at.x, at.y, 0)
    hung.rotation.set(nod.value, 0, lean.value)
    card.rotation.y = turn.value + look.x * 0.22
    const slack = Math.max(0, length - at.distanceTo(anchor))
    for (const { way, geometry } of straps) {
      const spots = geometry.getAttribute('position')
      const uvs = geometry.getAttribute('uv')
      for (let i = 0; i <= CUTS; i++) {
        const t = i / CUTS
        // a loose strap hangs out to its side
        const bow = Math.sin(t * Math.PI) * slack
        const x = lerp(anchor.x + way * 0.62, at.x + way * 0.05, t) + way * bow * 0.45
        const y = lerp(anchor.y, at.y, t) - bow * 0.35
        const twist = t * 0.5 * way
        for (const edge of [0, 1]) {
          const out = (edge - 0.5) * BROAD * lerp(1, 0.62, t ** 6)
          spots.setXYZ(i * 2 + edge, x + out * Math.cos(twist), y + out * way * 0.22, way * 0.03 - 0.05 + out * Math.sin(twist))
          uvs.setXY(i * 2 + edge, edge, (t * length) / 0.31)
        }
      }
      spots.needsUpdate = uvs.needsUpdate = true
      geometry.computeVertexNormals()
    }
    renderer.render(scene, camera)
  }

  /** Moves everything on, and returns whether it still swings. */
  const step = (dt: number) => {
    const goal = side * Math.PI
    if (drag?.moved) {
      spot.copy(at)
      // the strap gives a little, then holds
      const to = pull.clone().sub(anchor)
      to.setLength(Math.min(to.length(), length * 1.04)).add(anchor)
      at.set(damp(at.x, to.x, 18, dt), damp(at.y, to.y, 18, dt))
      speed.copy(at).sub(spot).divideScalar(Math.max(dt, 0.001))
    } else {
      speed.y -= GRAVITY * dt
      speed.multiplyScalar(Math.exp(-2 * dt))
      at.addScaledVector(speed, dt)
      const out = spot.copy(at).sub(anchor)
      if (out.length() > length) {
        out.normalize()
        at.copy(anchor).addScaledVector(out, length)
        const away = speed.dot(out)
        if (away > 0) speed.addScaledVector(out, -away * 1.12)
      }
    }
    spring(lean, Math.atan2(at.x - anchor.x, anchor.y - at.y) * 0.9 + clamp(speed.x * -0.02, -0.4, 0.4), 60, 5, dt)
    spring(turn, goal, 34, 6.5, dt)
    spring(nod, 0, 40, 3.2, dt)
    look.x = damp(look.x, look.goal, 4, dt)
    if (drag || at.distanceTo(rest) > 0.006 || Math.abs(speed.x) > 0.02) return true
    const moving = Math.abs(lean.rate) + Math.abs(turn.rate) + Math.abs(nod.rate)
    return moving > 0.01 || Math.abs(turn.value - goal) + Math.abs(lean.value) + Math.abs(nod.value) + Math.abs(look.x - look.goal) > 0.006
  }
  const settle = () => {
    at.copy(rest)
    speed.set(0, 0)
    for (const one of [lean, nod, turn]) one.value = one.rate = 0
    turn.value = side * Math.PI
    look.x = look.goal = 0
  }

  const stop = () => {
    running = false
    renderer.setAnimationLoop(null)
  }
  const wake = () => {
    if (gone || !size.w) return
    if (calm) {
      stop()
      settle()
      return pose()
    }
    if (running || !onScreen || document.hidden) return
    running = true
    previous = performance.now()
    renderer.setAnimationLoop((now) => {
      const passed = clamp((now - previous) / 1000, 0, 0.05)
      previous = now
      // in small steps, so a slow picture does not make it jump
      const parts = Math.max(1, Math.ceil(passed / 0.009))
      let busy = true
      for (let i = 0; i < parts; i++) busy = step(passed / parts)
      pose()
      if (!busy) stop()
    })
  }

  const layout = () => {
    const first = !size.w
    size.w = host.clientWidth
    size.h = host.clientHeight
    if (!size.w || !size.h || gone) return
    // beside the words the picture goes on over them, so the badge can swing that far
    const beside = size.w < window.innerWidth * 0.7 ? size.w * 0.8 : 0
    renderer.setSize(size.w + beside, size.h)
    camera.setViewOffset(size.w, size.h, 0, 0, size.w + beside, size.h)
    const tall = Math.max(H / 0.64, W / 0.62 / camera.aspect)
    size.half = tall / 2
    camera.position.set(0, 0, size.half / Math.tan(degToRad(VIEW / 2)))
    camera.updateProjectionMatrix()
    anchor.set(0, size.half + 0.5)
    rest.set(0, H / 2 + NECK - tall * 0.07)
    length = anchor.y - rest.y
    settle()
    // it has just been hung up
    if (first && !calm) at.set(-1.1, rest.y + 0.3)
    pose()
    wake()
  }

  const aim = (event: PointerEvent) => {
    const area = canvas.getBoundingClientRect()
    pointer.set(((event.clientX - area.left) / area.width) * 2 - 1, 1 - ((event.clientY - area.top) / area.height) * 2)
  }
  const onCard = () => {
    ray.setFromCamera(pointer, camera)
    return ray.intersectObject(body, false).length > 0
  }
  const inWorld = ({ clientX, clientY }: PointerEvent) => {
    const area = host.getBoundingClientRect()
    const scale = (size.half * 2) / size.h
    return new THREE.Vector2((clientX - area.left - size.w / 2) * scale, (area.top + size.h / 2 - clientY) * scale)
  }
  const onDown = (event: PointerEvent) => {
    if (event.button || drag) return
    aim(event)
    if (!onCard()) return
    drag = { id: event.pointerId, from: inWorld(event).sub(at), x: event.clientX, y: event.clientY, moved: false }
    host.setPointerCapture(event.pointerId)
  }
  const onMove = (event: PointerEvent) => {
    aim(event)
    if (drag?.id === event.pointerId) {
      drag.moved ||= !calm && Math.hypot(event.clientX - drag.x, event.clientY - drag.y) > TAP
      pull.copy(inWorld(event)).sub(drag.from)
      host.style.cursor = 'grabbing'
    } else {
      if (event.pointerType !== 'mouse') return
      look.goal = calm ? 0 : pointer.x
      host.style.cursor = onCard() ? 'grab' : ''
    }
    if (!calm) wake()
  }
  const onUp = (event: PointerEvent) => {
    if (drag?.id !== event.pointerId) return
    const { moved } = drag
    drag = null
    host.style.cursor = ''
    speed.clampLength(0, 16)
    if (!moved && event.type === 'pointerup') onTurn()
    wake()
  }
  const onLeave = () => {
    look.goal = 0
    if (!calm) wake()
  }
  const onScroll = () => {
    const moved = window.scrollY - scrolled
    scrolled = window.scrollY
    if (calm || !onScreen) return
    nod.rate = clamp(nod.rate + moved * 0.0032, -1.1, 1.1)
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
    window.removeEventListener('scroll', onScroll)
    document.removeEventListener('visibilitychange', sync)
    canvas.removeEventListener('webglcontextlost', lost)
    host.removeEventListener('pointerdown', onDown)
    host.removeEventListener('pointermove', onMove)
    host.removeEventListener('pointerup', onUp)
    host.removeEventListener('pointercancel', onUp)
    host.removeEventListener('pointerleave', onLeave)
    host.style.cursor = ''
    delete host.dataset.scene
    canvas.remove()
    environment.dispose()
    release(renderer, scene)
  }
  function lost() {
    dispose()
    onLost()
  }

  await renderer.compileAsync(scene, camera)

  canvas.addEventListener('webglcontextlost', lost)
  host.addEventListener('pointerdown', onDown)
  host.addEventListener('pointermove', onMove)
  host.addEventListener('pointerup', onUp)
  host.addEventListener('pointercancel', onUp)
  host.addEventListener('pointerleave', onLeave)
  window.addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('visibilitychange', sync)
  host.prepend(canvas)
  // hides the flat one
  host.dataset.scene = 'on'
  resize.observe(host)
  visibility.observe(host)

  return {
    setCalm: (next) => {
      calm = next
      wake()
    },
    choose: (index) => {
      side = index
      wake()
    },
    dispose,
  }
}
