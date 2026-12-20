import * as THREE from 'three'
import { LION } from '@/components/logo'
import { paint, release, roomLight } from './three-kit'
import type { Scene } from './use-scene'
import { weave } from './weave'

const { clamp, damp, degToRad, lerp } = THREE.MathUtils

const W = 3.4
const H = 2.2
const PAPER = { w: 3.12, h: 2.04 }
const OUT = [0.62, 1] as const // how far the letter stands out, empty and full
const FULL = 120 // letters, when it stands out furthest
const LINES = 4 // of the message, the last ones; more would be behind the folds
const RISE = 0.64 // where the camera looks while the letter is out
const VIEW = 26
const LEAN = -0.24 // it is seen a little from the side
const FRESH = 0.7 // seconds the last word stays saffron
const TAP = 6 // pixels a press may wander and still be a tap
const INK = '#151515'
const SAFFRON = '#f2b84b'
const ENVELOPE = '#fdfcf9'

export type Post = 'writing' | 'sending' | 'sent'
export type Words = { name: string; message: string }
export type LetterScene = Scene & {
  /** What is on the letter, and who it is from. */
  write: (words: Words) => void
  /** Writing: it is open. Sending: the letter slides in and it closes. Sent: it turns round and is postmarked. */
  post: (state: Post) => void
  /** Turns it round, to see the other side. */
  turn: () => void
}

/** Breaks words over lines, also where the writer did. */
function wrap(ctx: CanvasRenderingContext2D, text: string, width: number) {
  return text.split('\n').flatMap((part) => {
    const lines = ['']
    for (let word of part.split(' ')) {
      while (ctx.measureText(word).width > width) {
        let fits = word.length - 1
        while (ctx.measureText(word.slice(0, fits)).width > width) fits--
        lines.push(word.slice(0, fits))
        word = word.slice(fits)
      }
      const joined = lines.at(-1) ? `${lines.at(-1)} ${word}` : word
      if (ctx.measureText(joined).width <= width) lines[lines.length - 1] = joined
      else lines.push(word)
    }
    return lines
  })
}

/** A flat piece of paper with this outline. Its drawing covers it from edge to edge. */
function sheet(points: [number, number][], depth = 0.014) {
  const geometry = new THREE.ExtrudeGeometry(new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y))), { depth, bevelEnabled: false })
  const { position, uv } = geometry.attributes as Record<string, THREE.BufferAttribute>
  for (let i = 0; i < position!.count; i++) uv!.setXY(i, position!.getX(i) / W + 0.5, position!.getY(i) / H + 0.5)
  return geometry
}

/**
 * The visitor's letter in its envelope. What is typed in the form is written on the letter, which stands out
 * further as it fills. When the message goes off the letter slides in, the flap closes under the lion seal,
 * and once it has really been sent the envelope turns round and gets today's postmark. It can be turned by hand.
 * It draws only while something moves. Throws when the browser has no WebGL.
 */
export async function createLetterScene(host: HTMLElement, to: { name: string; first: string; lines: string[]; timeZone: string }, onLost: () => void): Promise<LetterScene> {
  const font = getComputedStyle(host).getPropertyValue('--sans') || 'sans-serif'
  const [woven] = await Promise.all([weave(to.name), ...[400, 500].map((weight) => document.fonts.load(`${weight} 20px ${font}`).catch(() => []))])

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  const { domElement: canvas } = renderer
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.toneMapping = THREE.NeutralToneMapping
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  canvas.className = 'letter-canvas'
  canvas.setAttribute('aria-hidden', 'true')

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(VIEW, 1, 1, 60)
  const environment = roomLight(renderer)
  scene.environment = environment.texture
  scene.environmentIntensity = 0.3
  const sun = new THREE.DirectionalLight('#ffffff', 2.1)
  sun.position.set(-3, 6, 7)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.normalBias = 0.012
  sun.shadow.radius = 5
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4.5, bottom: -4, near: 1, far: 22 })
  // its shadow on the wall, far enough behind it to be soft
  const shade = paint(512, 384, (ctx) => {
    ctx.filter = 'blur(26px)'
    ctx.fillStyle = 'rgb(40 40 55 / 0.55)'
    ctx.fillRect(86, 86, 340, 212)
  })
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(5.7, 4.3), new THREE.MeshBasicMaterial({ map: shade, transparent: true, depthWrite: false, opacity: 0.6 }))
  scene.add(sun, new THREE.HemisphereLight('#ffffff', '#c9c5bd', 1.55), wall)

  const whole = new THREE.Group()
  scene.add(whole)
  const matte = (options: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial({ roughness: 0.85, ...options })
  const add = (parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material | THREE.Material[], z = 0) => {
    const mesh = new THREE.Mesh(geometry, material)
    mesh.position.z = z
    mesh.castShadow = mesh.receiveShadow = true
    parent.add(mesh)
    return mesh
  }

  // the lining: my name woven in squares, as on the garments and the strap of the badge
  const lining = paint(1360, 880, (ctx) => {
    ctx.fillStyle = INK
    ctx.fillRect(0, 0, 1360, 880)
    const cell = 20
    for (let y = 0; y < 880 / cell; y++)
      for (let x = 0; x < 1360 / cell; x++) {
        const row = woven[y % woven.length]!
        const thread = row[x % row.length]!
        if (!thread) continue
        ctx.globalAlpha = 0.16 + thread * 0.6
        ctx.fillStyle = '#f3f3f3'
        ctx.fillRect(x * cell + 1, y * cell + 1, cell - 3, cell - 3)
      }
  })
  lining.wrapT = THREE.RepeatWrapping

  const outside = matte({ color: ENVELOPE })
  const under = matte({ color: '#ebe8e1' }) // the folds from the sides lie deeper
  const crease = new THREE.LineBasicMaterial({ color: '#b9b5ac' })
  const inside = matte({ map: lining })

  // the side with the address: its back is the lining
  let sender = ''
  const drawFront = (ctx: CanvasRenderingContext2D) => {
    const [w, h] = [1360, 880]
    ctx.fillStyle = ENVELOPE
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = INK
    ctx.textBaseline = 'alphabetic'
    ctx.font = `500 76px ${font}`
    ctx.fillText(to.name, 470, 500)
    ctx.font = `400 58px ${font}`
    to.lines.forEach((line, i) => ctx.fillText(line, 470, 584 + i * 74))
    if (sender) {
      ctx.font = `400 40px ${font}`
      ctx.fillStyle = '#5d5d5d'
      ctx.fillText('From', 80, 110)
      ctx.fillStyle = INK
      ctx.font = `500 48px ${font}`
      ctx.fillText(sender, 80, 168, 800)
    }
    // the stamp, with its bitten edge
    const [x, y, side] = [1056, 70, 224]
    ctx.fillStyle = SAFFRON
    ctx.fillRect(x, y, side, side)
    ctx.fillStyle = ENVELOPE
    for (let i = 0; i <= 10; i++)
      for (const [dx, dy] of [[i, 0], [i, 10], [0, i], [10, i]] as const) {
        ctx.beginPath()
        ctx.arc(x + (dx * side) / 10, y + (dy * side) / 10, 7, 0, Math.PI * 2)
        ctx.fill()
      }
    ctx.save()
    ctx.translate(x + 42, y + 42)
    ctx.scale(140 / 512, 140 / 512)
    ctx.fillStyle = INK
    ctx.fill(new Path2D(LION), 'evenodd')
    ctx.restore()
  }
  const front = paint(1360, 880, drawFront)
  const body: [number, number][] = [[-W / 2, -H / 2], [W / 2, -H / 2], [W / 2, H / 2], [-W / 2, H / 2]]
  add(whole, sheet(body), [inside, outside], -0.06)
  const address = new THREE.Mesh(new THREE.PlaneGeometry(W, H).rotateY(Math.PI), matte({ map: front }))
  address.position.z = -0.061
  address.receiveShadow = true
  whole.add(address)

  // the edges at the sides, so nobody looks in through the gap
  for (const way of [-1, 1]) add(whole, new THREE.BoxGeometry(0.012, H, 0.1), outside, -0.01).position.x = way * (W / 2 - 0.006)

  // the side that opens: two folds from the sides, and one from below over them
  for (const way of [-1, 1]) add(whole, sheet([[(way * W) / 2, -H / 2], [(way * W) / 2, H / 2], [way * 0.1, 0.02], [way * 0.1, -0.1]]), under, 0.03)
  const below = add(whole, sheet([[-W / 2, -H / 2], [W / 2, -H / 2], [0.16, 0.1], [0.05, 0.16], [-0.05, 0.16], [-0.16, 0.1]]), outside, 0.048)
  below.add(new THREE.LineSegments(new THREE.EdgesGeometry(below.geometry, 40), crease))

  // the flap turns on the top edge
  const hinge = new THREE.Group()
  hinge.position.set(0, H / 2, -0.05)
  whole.add(hinge)
  const FLAP = 1.36
  const flapShape: [number, number][] = [[-W / 2, 0], [W / 2, 0], [0.2, FLAP - 0.08], [0.07, FLAP], [-0.07, FLAP], [-0.2, FLAP - 0.08]]
  const flapBack = add(hinge, sheet(flapShape), outside, -0.014)
  flapBack.add(new THREE.LineSegments(new THREE.EdgesGeometry(flapBack.geometry, 40), crease))
  add(hinge, sheet(flapShape, 0.002), inside, 0.001)
  const wax = new THREE.Group()
  wax.position.set(0, FLAP - 0.2, -0.016)
  wax.rotation.set(0, Math.PI, Math.PI)
  hinge.add(wax)
  const seal = add(wax, new THREE.CylinderGeometry(0.3, 0.31, 0.05, 48).rotateX(Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: SAFFRON, roughness: 0.4, clearcoat: 0.5 }), 0.02)
  seal.receiveShadow = false
  const lion = paint(256, 256, (ctx) => {
    ctx.translate(40, 40)
    ctx.scale(176 / 512, 176 / 512)
    ctx.fillStyle = INK
    ctx.fill(new Path2D(LION), 'evenodd')
  })
  const onSeal = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.6), new THREE.MeshBasicMaterial({ map: lion, transparent: true }))
  onSeal.position.z = 0.047
  wax.add(onSeal)

  // the letter
  let words: Words = { name: '', message: '' }
  let typed = -9 // when the last letter came
  let clock = 0
  let glowing = false
  const drawLetter = (ctx: CanvasRenderingContext2D) => {
    const [w, h] = [1248, 816]
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, w, h)
    ctx.textBaseline = 'alphabetic'
    ctx.fillStyle = INK
    ctx.font = `500 64px ${font}`
    ctx.fillText(`Hello ${to.first},`, 70, 104)
    ctx.font = `400 50px ${font}`
    const message = words.message.replace(new RegExp(`^Hello ${to.first},\\s*`), '')
    const lines = wrap(ctx, message, w - 140)
    const shown = lines.slice(-LINES)
    const step = 70
    ctx.strokeStyle = '#dedbd4'
    ctx.lineWidth = 2
    for (let i = 0; i < 8; i++) {
      ctx.beginPath()
      ctx.moveTo(70, 196 + i * step)
      ctx.lineTo(w - 70, 196 + i * step)
      ctx.stroke()
    }
    shown.forEach((line, i) => {
      const y = 182 + i * step
      ctx.fillStyle = INK
      ctx.fillText(line, 70, y)
      if (!glowing || i < shown.length - 1) return
      // the word being written
      const from = line.trimEnd().lastIndexOf(' ') + 1
      const x = 70 + ctx.measureText(line.slice(0, from)).width
      ctx.fillStyle = SAFFRON
      ctx.fillRect(x - 5, y - 44, ctx.measureText(line.slice(from)).width + 10, 58)
      ctx.fillStyle = INK
      ctx.fillText(line.slice(from), x, y)
    })
    if (words.name && shown.length < LINES) {
      ctx.font = `500 50px ${font}`
      ctx.fillStyle = INK
      ctx.fillText(words.name, 70, 182 + (message ? shown.length : 0) * step, w - 140)
    }
  }
  const written = paint(1248, 816, drawLetter)
  const paper = new THREE.PlaneGeometry(PAPER.w, PAPER.h, 1, 16)
  const bend = paper.attributes.position!
  for (let i = 0; i < bend.count; i++) bend.setZ(i, -0.05 * (bend.getY(i) / PAPER.h + 0.5) ** 2)
  paper.computeVertexNormals()
  const letter = add(whole, paper, matte({ map: written, side: THREE.DoubleSide }), 0.005)

  // the postmark, over the stamp
  const postmark = paint(640, 340, (ctx) => {
    ctx.strokeStyle = ctx.fillStyle = INK
    ctx.lineWidth = 9
    for (const radius of [140, 100]) {
      ctx.beginPath()
      ctx.arc(470, 170, radius, 0, Math.PI * 2)
      ctx.stroke()
    }
    for (let i = 0; i < 4; i++) {
      ctx.beginPath()
      for (let x = 0; x <= 320; x += 4) ctx.lineTo(x, 95 + i * 50 + Math.sin(x / 21) * 11)
      ctx.stroke()
    }
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = `500 54px ${font}`
    ctx.fillText(new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: to.timeZone }), 470, 172)
  })
  const mark = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.85).rotateY(Math.PI), new THREE.MeshBasicMaterial({ map: postmark, transparent: true, depthWrite: false }))
  mark.position.set(-0.5, 0.56, -0.066)
  mark.rotation.z = 0.12
  whole.add(mark)

  const repaint = (texture: THREE.CanvasTexture, draw: (ctx: CanvasRenderingContext2D) => void) => {
    const ctx = (texture.image as HTMLCanvasElement).getContext('2d')
    if (!ctx) return
    draw(ctx)
    texture.needsUpdate = true
  }

  const size = { w: 0, h: 0 }
  const look = { x: 0, y: 0, goalX: 0, goalY: 0 }
  const now = { out: 0, flap: 1, seal: 0, yaw: LEAN, mark: 0, up: RISE }
  let state: Post = 'writing'
  let turned = 0 // half turns made by hand
  let pull = 0 // while it is in the hand
  let held: { id: number; x: number; moved: boolean } | null = null
  let distance = 12
  let stale = true
  let calm = false
  let onScreen = false
  let gone = false
  let running = false
  let previous = 0

  /** Returns whether anything is still on its way. */
  const render = (dt: number) => {
    if (!size.w) return false
    clock += dt
    const soft = (from: number, goal: number, speed: number) => (calm || Math.abs(goal - from) < 0.0008 ? goal : damp(from, goal, speed, dt))
    const glow = !calm && clock - typed < FRESH
    if (stale || glow !== glowing) {
      glowing = glow
      stale = false
      repaint(written, drawLetter)
    }

    const full = Math.min(1, words.message.length / FULL)
    const out = state === 'writing' && now.flap > 0.96 ? lerp(...OUT, full) : state === 'writing' ? now.out : 0
    const flap = state === 'writing' || now.out > 0.06 ? 1 : 0
    const closed = now.flap < 0.04
    const yaw = (state === 'sent' && closed && now.seal > 0.9 ? Math.PI + 0.2 : LEAN) + turned * Math.PI + pull
    const stamped = state === 'sent' && closed && Math.abs(now.yaw - yaw) < 0.12 ? 1 : 0
    const up = state === 'writing' ? RISE : 0
    const sealed = flap === 0 && closed ? 1 : 0
    const goals = { out, flap, seal: sealed, yaw, mark: stamped, up }
    now.out = soft(now.out, out, 6)
    now.flap = soft(now.flap, flap, 6)
    now.seal = soft(now.seal, sealed, sealed ? 14 : 30)
    now.yaw = soft(now.yaw, yaw, held ? 20 : 4.5)
    now.mark = soft(now.mark, stamped, stamped ? 13 : 30)
    now.up = soft(now.up, up, 4)
    look.x = soft(look.x, calm ? 0 : look.goalX, 5)
    look.y = soft(look.y, calm ? 0 : look.goalY, 5)

    letter.position.y = now.out - (H - PAPER.h) / 2 + 0.02
    hinge.rotation.x = (1 - now.flap) * (Math.PI - 0.02)
    // closed, it lies over the folds
    hinge.position.z = lerp(0.068, -0.05, now.flap)
    whole.rotation.set(look.y * 0.1, now.yaw + look.x * 0.16, 0)
    wax.visible = now.seal > 0.02
    wax.scale.setScalar(lerp(1.5, 1, now.seal))
    wall.position.set(0.42, -0.4 + now.out * 0.25, -1.9)
    wall.scale.set(0.35 + 0.65 * Math.abs(Math.cos(whole.rotation.y)), 1 + now.out * 0.22, 1)
    mark.visible = now.mark > 0.02
    mark.scale.setScalar(lerp(1.5, 1, now.mark))
    ;(mark.material as THREE.MeshBasicMaterial).opacity = now.mark * 0.85

    camera.position.set(0, now.up + 0.35, distance)
    camera.lookAt(0, now.up, 0)
    renderer.render(scene, camera)
    return glow || !!held || look.x !== look.goalX || look.y !== look.goalY || (Object.keys(goals) as (keyof typeof goals)[]).some((key) => now[key] !== goals[key]) || (state === 'writing' && now.out < OUT[0] - 0.01) || (state === 'sent' && !turned && now.mark < 1)
  }

  const stop = () => {
    running = false
    renderer.setAnimationLoop(null)
  }
  /** Runs until everything lies still, then rests. */
  const wake = () => {
    if (gone) return
    if (calm) {
      stop()
      // one step waits for the other, so all of them are taken at once
      for (let i = 0; i < 6; i++) render(0)
      return
    }
    if (running || !onScreen || document.hidden) return
    running = true
    previous = performance.now()
    renderer.setAnimationLoop((time) => {
      const dt = clamp((time - previous) / 1000, 0, 0.04)
      previous = time
      if (!render(dt)) stop()
    })
  }
  const layout = () => {
    size.w = host.clientWidth
    size.h = host.clientHeight
    if (!size.w || !size.h || gone) return
    renderer.setSize(size.w, size.h)
    camera.aspect = size.w / size.h
    const half = Math.tan(degToRad(VIEW / 2))
    distance = Math.max(2 / half, 1.98 / (half * camera.aspect)) + 0.4
    camera.updateProjectionMatrix()
    render(0)
  }

  const turn = () => {
    turned = turned ? 0 : 1
    wake()
  }
  const onDown = (event: PointerEvent) => {
    if (event.button || held) return
    held = { id: event.pointerId, x: event.clientX, moved: false }
    canvas.setPointerCapture(event.pointerId)
  }
  const onMove = (event: PointerEvent) => {
    const area = canvas.getBoundingClientRect()
    if (held?.id === event.pointerId) {
      held.moved ||= !calm && Math.abs(event.clientX - held.x) > TAP
      if (held.moved) pull = ((event.clientX - held.x) / area.width) * Math.PI * 1.3
      return wake()
    }
    if (event.pointerType !== 'mouse') return
    look.goalX = ((event.clientX - area.left) / area.width) * 2 - 1
    look.goalY = ((event.clientY - area.top) / area.height) * 2 - 1
    wake()
  }
  const onUp = (event: PointerEvent) => {
    if (held?.id !== event.pointerId) return
    const { moved } = held
    held = null
    if (!moved && event.type === 'pointerup') turned = turned ? 0 : 1
    // it goes on to the side that is nearest
    else turned += Math.round(pull / Math.PI + Math.sign(pull) * 0.2)
    pull = 0
    wake()
  }
  const onLeave = () => {
    look.goalX = look.goalY = 0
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

  // the graphics card gets everything ready before anything is shown
  await renderer.compileAsync(scene, camera)

  canvas.addEventListener('webglcontextlost', lost)
  canvas.addEventListener('pointerdown', onDown)
  canvas.addEventListener('pointermove', onMove)
  canvas.addEventListener('pointerup', onUp)
  canvas.addEventListener('pointercancel', onUp)
  canvas.addEventListener('pointerleave', onLeave)
  document.addEventListener('visibilitychange', sync)
  host.append(canvas)
  // hides the flat version
  host.dataset.scene = 'on'
  resize.observe(host)
  visibility.observe(host)

  return {
    setCalm: (next) => {
      calm = next
      wake()
    },
    write: (next) => {
      if (next.message === words.message && next.name === words.name) return
      if (next.message.length > words.message.length) typed = clock
      words = next
      stale = true
      if (sender !== next.name.trim()) {
        sender = next.name.trim()
        repaint(front, drawFront)
      }
      wake()
    },
    post: (next) => {
      if (next === state) return
      state = next
      turned = 0
      wake()
    },
    turn,
    dispose,
  }
}
