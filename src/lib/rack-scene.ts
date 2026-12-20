import * as THREE from 'three'
import { LION } from '@/components/logo'
import { paint, release, roomLight } from './three-kit'
import type { Scene } from './use-scene'
import { BAND, REPEAT, weave } from './weave'

/** The back has the result and the names of the team, as on the shirts of an event. */
export type Garment = { name: string; colour: string; ink: string; cut: 'tee' | 'sweater' | 'hoodie'; back?: { result: string; names: string[] } }

const { clamp, damp, degToRad, lerp } = THREE.MathUtils

// A garment is built one unit from shoulder to shoulder, hem at 0, then scaled to the room on the page.
const TOP = 1.24 // the neck
const DROP = 0.22 // from the rail to the neck
const HALF = 0.55 // what the print covers, either side of the middle
const SPAN = 1.4 // with both sleeves, and some air
const ASIDE = degToRad(66) // how far a garment turns away while it waits on the rail
const RAIL = 40 // from the top edge to the rail, in pixels
const BELOW = 120 // kept free under the hems, for the shadows
const WIDEST = 480 // the room for the garment in front, in pixels
const DISTANCE = 1900

type Ring = THREE.Vector3[]

/** Cloth through a row of closed rings. The front half of the rings goes in group 0, the back in group 1. */
function loft(rings: Ring[]) {
  const around = rings[0]!.length
  const front: number[] = []
  const back: number[] = []
  for (let j = 0; j < rings.length - 1; j++) {
    for (let i = 0; i < around; i++) {
      const next = (i + 1) % around
      const [a, b, c, d] = [j * around + i, j * around + next, (j + 1) * around + i, (j + 1) * around + next] as const
      ;(i < around / 2 ? front : back).push(a, c, b, b, c, d)
    }
  }
  const points = rings.flat()
  const geometry = new THREE.BufferGeometry().setFromPoints(points)
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(points.flatMap(({ x, y }) => [(x + HALF) / (HALF * 2), y / TOP]), 2))
  geometry.setIndex([...front, ...back])
  geometry.addGroup(0, front.length, 0)
  geometry.addGroup(front.length, back.length, 1)
  geometry.computeVertexNormals()
  return geometry
}

/** Height, half width and half depth of the body, from the hem up. */
const BODY = [
  [0, 0.425, 0.1], [0.04, 0.43, 0.105], [0.3, 0.42, 0.1], [0.6, 0.415, 0.098], [0.85, 0.425, 0.095], [0.98, 0.44, 0.08],
  [1.06, 0.435, 0.062], [1.11, 0.39, 0.055], [1.16, 0.29, 0.055], [1.2, 0.2, 0.06], [TOP, 0.145, 0.066],
] as const

const power = (value: number) => Math.sign(value) * Math.abs(value) ** 0.8

function bodyRings(phase: number) {
  const across = (pick: 1 | 2) => new THREE.SplineCurve(BODY.map((row) => new THREE.Vector2(row[0], row[pick])))
  const widths = across(1)
  const depths = across(2)
  return Array.from({ length: 49 }, (_, j): Ring => {
    const { x: y, y: w } = widths.getPoint(j / 48)
    const d = depths.getPoint(j / 48).y
    const low = clamp(1 - y / 0.95, 0, 1)
    return Array.from({ length: 96 }, (_, i) => {
      const angle = (i / 96) * Math.PI * 2
      const x = power(Math.cos(angle)) * w
      const side = power(Math.sin(angle))
      // folds start under the chest and deepen towards the hem
      const hang = (Math.sin(x * 19 + phase) + Math.sin(x * 33 + phase * 2) * 0.45) * 0.034 * low ** 1.2
      // and a few run from the shoulders to the middle of the chest
      const pull = Math.sin(y * 24 + Math.abs(x) * 26 + phase) * 0.007 * clamp(Math.abs(x) * 4, 0, 1) * clamp((y - 0.45) * 3, 0, 1)
      const fold = hang + pull
      const dip = side > 0 ? 0.085 * side * clamp((y - 1.1) / 0.14, 0, 1) : 0
      return new THREE.Vector3(x, y - dip, side * d + fold * Math.abs(side))
    })
  })
}

function sleeveRings(way: number, long: boolean, phase: number) {
  const arm: [number, number][] = long
    ? [[0.3, 1.02], [0.43, 0.98], [0.515, 0.82], [0.545, 0.56], [0.535, 0.28]]
    : [[0.3, 1.02], [0.43, 0.98], [0.515, 0.87], [0.555, 0.74]]
  const path = new THREE.CatmullRomCurve3(arm.map(([x, y]) => new THREE.Vector3(x * way, y, 0)))
  const count = long ? 33 : 17
  // from the cuff up, like the body, so the faces turn outwards
  return Array.from({ length: count }, (_, j): Ring => {
    const t = 1 - j / (count - 1)
    const seam = Math.min(1, t / 0.3) // starts thin, inside the body
    const centre = path.getPoint(t)
    const along = path.getTangent(t)
    const wide = lerp(0.112, long ? 0.066 : 0.105, t) * lerp(0.75, 1, seam)
    const deep = lerp(0.06, long ? 0.04 : 0.052, t) * lerp(0.6, 1, seam)
    return Array.from({ length: 28 }, (_, i) => {
      const angle = (i / 28) * Math.PI * 2
      // the cloth gathers at the elbow and over the cuff, on a slant
      const gather = long ? Math.sin(t * Math.PI) * 0.6 + t ** 4 * 0.8 * (1 - t) * 4 : Math.sin(t * Math.PI) * 0.5
      const crease = Math.sin(t * 40 + Math.cos(angle) * 2.2 * way + phase) * 0.0075 * gather
      const out = Math.cos(angle) * (wide + crease * 0.5)
      return new THREE.Vector3(centre.x - along.y * out, centre.y + along.x * out, Math.sin(angle) * deep + Math.sin(angle) * crease)
    })
  })
}

/** The same rings, a little bigger: a band of ribbing over an edge. */
const swell = (rings: Ring[], by: number) =>
  rings.map((ring) => {
    const centre = ring.reduce((sum, point) => sum.add(point), new THREE.Vector3()).divideScalar(ring.length)
    return ring.map((point) => point.clone().add(point.clone().sub(centre).setLength(by)))
  })

/** Words over as many lines as they need. */
function wrap(ctx: CanvasRenderingContext2D, text: string, width: number) {
  const lines: string[] = []
  for (const word of text.split(' ')) {
    const joined = lines.length ? `${lines.at(-1)} ${word}` : word
    if (lines.length && ctx.measureText(joined).width <= width) lines[lines.length - 1] = joined
    else lines.push(word)
  }
  return lines
}

/** What is printed on the cloth: the lion and the name in front, the result and the team on the back, and a woven band all the way round. */
function paintCloth({ name, colour, ink, cut, back }: Garment, font: string, front: boolean, blank: boolean, woven: number[][]) {
  const w = 1024
  const h = Math.round((w * TOP) / (HALF * 2))
  const at = (y: number) => h - (y / TOP) * h
  return paint(w, h, (ctx) => {
    ctx.fillStyle = colour
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = ctx.strokeStyle = ink

    const stitch = 8
    const band = at(0.25)
    const strong = blank ? 0.35 : 0.92
    ctx.globalAlpha = strong
    for (const y of [-2.5, BAND + 1]) ctx.fillRect(0, band + y * stitch, w, stitch * 1.5)
    woven.forEach((row, j) => {
      for (let i = 0; i < w / stitch; i++) {
        const thread = row[i % REPEAT]!
        if (!thread) continue
        ctx.globalAlpha = strong * thread
        ctx.fillRect(i * stitch, band + j * stitch, stitch - 1, stitch - 1)
      }
    })
    // the seam of the hem
    ctx.globalAlpha = 0.35
    ctx.lineWidth = 3
    ctx.setLineDash([11, 7])
    ctx.strokeRect(-9, at(0.045), w + 18, h)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'top'
    if (!front) {
      if (!back) return
      // it is seen from behind
      ctx.translate(w, 0)
      ctx.scale(-1, 1)
      ctx.globalAlpha = 1
      const size = 88
      ctx.font = `600 ${size}px ${font}`
      const top = at(cut === 'hoodie' ? 0.93 : 1)
      const lines = wrap(ctx, back.result, 620)
      lines.forEach((line, i) => ctx.fillText(line, w / 2, top + i * size, 640))
      ctx.font = `500 45px ${font}`
      back.names.forEach((one, i) => ctx.fillText(one, w / 2, top + lines.length * size + 40 + i * 54, 640))
      return
    }

    if (cut === 'hoodie') {
      // the pocket, sewn on: it throws a little shadow and has a double seam
      const pocket = (inset: number) => {
        ctx.beginPath()
        ctx.moveTo(w * 0.34 + inset, at(0.53) + inset)
        ctx.lineTo(w * 0.66 - inset, at(0.53) + inset)
        ctx.lineTo(w * 0.75 - inset * 1.3, at(0.36))
        ctx.lineTo(w * 0.75 - inset * 1.3, at(0.3) - inset)
        ctx.lineTo(w * 0.25 + inset * 1.3, at(0.3) - inset)
        ctx.lineTo(w * 0.25 + inset * 1.3, at(0.36))
        ctx.closePath()
      }
      ctx.save()
      ctx.globalAlpha = 1
      ctx.fillStyle = colour
      ctx.shadowColor = 'rgb(0 0 0 / .55)'
      ctx.shadowBlur = 16
      ctx.shadowOffsetY = 6
      pocket(0)
      ctx.fill()
      ctx.restore()
      ctx.globalAlpha = 0.4
      for (const inset of [9, 19]) {
        pocket(inset)
        ctx.stroke()
      }
    }
    ctx.setLineDash([])
    const lion = cut === 'hoodie' ? 220 : 270
    const path = new Path2D(LION)
    ctx.globalAlpha = blank ? 0.5 : 1
    ctx.save()
    ctx.translate((w - lion) / 2, at(1.02))
    ctx.scale(lion / 512, lion / 512)
    if (blank) {
      ctx.lineWidth = 9
      ctx.setLineDash([26, 18])
      ctx.stroke(path)
    } else ctx.fill(path, 'evenodd')
    ctx.restore()

    const size = 66
    ctx.font = `600 ${size}px ${font}`
    wrap(ctx, name, 540).forEach((line, i) => ctx.fillText(line, w / 2, at(1.02) + lion + 26 + i * size * 1.02, 600))
  })
}

/** Knitted threads, as heights. */
function paintKnit() {
  const texture = paint(64, 64, (ctx) => {
    ctx.fillStyle = '#777'
    ctx.fillRect(0, 0, 64, 64)
    ctx.strokeStyle = '#ccc'
    ctx.lineWidth = 3
    for (let y = -8; y < 72; y += 8) {
      for (let x = 0; x < 64; x += 16) {
        ctx.beginPath()
        ctx.moveTo(x + 1, y)
        ctx.lineTo(x + 8, y + 7)
        ctx.lineTo(x + 15, y)
        ctx.stroke()
      }
    }
  })
  texture.colorSpace = THREE.NoColorSpace
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(26, 30)
  return texture
}

const tube = (points: [number, number, number?][], radius: number) =>
  new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(([x, y, z = 0]) => new THREE.Vector3(x, y, z))), 48, radius, 10)

export type RackScene = Scene & {
  /** Where scrolling has it: 1.5 is halfway from the second to the third. Null gives it back to `choose`. */
  walk: (place: number | null) => void
  /** The garment under the pointer, which comes first. */
  point: (index: number | null) => void
  /** Shows the back of one garment, or of none. */
  turn: (index: number | null) => void
}

/**
 * A clothes rack over the list in `host`: one garment for each item, the last one blank. The page
 * keeps the layout, the clicks and the keyboard, and this follows the boxes of the list. `choose`
 * turns a garment to the front, where its box has opened up. Throws when the browser has no WebGL.
 */
export async function createRackScene(host: HTMLElement, garments: Garment[], onLost: () => void): Promise<RackScene> {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  const { domElement: canvas } = renderer
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.toneMapping = THREE.NeutralToneMapping
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  canvas.className = 'rack-canvas'
  canvas.setAttribute('aria-hidden', 'true')

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(20, 1, 300, 4000)
  const environment = roomLight(renderer)
  scene.environment = environment.texture
  scene.environmentIntensity = 0.5
  const sun = new THREE.DirectionalLight('#fff3e0', 1.75)
  sun.position.set(-620, 900, 1150)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.normalBias = 1.5
  sun.shadow.radius = 7
  const rim = new THREE.DirectionalLight('#ffd2a0', 1.6)
  rim.position.set(900, 700, -700)
  scene.add(sun, rim)

  const font = getComputedStyle(host).getPropertyValue('--sans') || 'sans-serif'
  // a texture is painted once, so the font has to be there first
  await Promise.allSettled([document.fonts.load(`600 20px ${font}`)])

  // the rack, sized in `layout`
  const steel = new THREE.MeshStandardMaterial({ color: '#d4d6da', metalness: 1, roughness: 0.28, envMapIntensity: 1.5 })
  const rubber = new THREE.MeshStandardMaterial({ color: '#2b2b2d', roughness: 0.7 })
  const pole = new THREE.CylinderGeometry(1, 1, 1, 24)
  const rail = new THREE.Mesh(pole, steel)
  const bar = new THREE.Mesh(pole, steel)
  rail.rotation.z = bar.rotation.z = Math.PI / 2
  const joint = new THREE.SphereGeometry(9, 24, 16)
  const wheel = new THREE.CylinderGeometry(8, 8, 6, 24).rotateZ(Math.PI / 2)
  const stands = [-1, 1].map((way) => {
    const group = new THREE.Group()
    const post = new THREE.Mesh(pole, steel)
    const foot = new THREE.Mesh(pole, steel)
    foot.rotation.x = Math.PI / 2
    foot.scale.set(5.5, 190, 5.5)
    const wheels = [-88, 88].map((z) => {
      const mesh = new THREE.Mesh(wheel, rubber)
      mesh.position.z = z
      return mesh
    })
    group.add(post, new THREE.Mesh(joint, steel), foot, ...wheels)
    scene.add(group)
    return { way, group, post, foot, wheels }
  })
  // the card is the wall: only the shadows on it are drawn
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(6000, 4000), new THREE.ShadowMaterial({ opacity: 0.2 }))
  wall.position.z = -150
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(6000, 2000).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ opacity: 0.3 }))
  scene.add(rail, bar, wall, floor)

  const knit = paintKnit()
  const wood = new THREE.MeshPhysicalMaterial({ color: '#b07a45', roughness: 0.45, clearcoat: 0.4 })
  const hook = tube([[0.052, -0.012], [0.038, 0.036], [0, 0.052], [-0.038, 0.036], [-0.052, 0], [-0.036, -0.042], [0, -0.078], [0, -0.14], [0, -0.21]], 0.0085)
  const shoulders = tube([[-0.37, -0.4], [-0.22, -0.325], [-0.09, -0.262], [0, -0.225], [0.09, -0.262], [0.22, -0.325], [0.37, -0.4]], 0.016)

  const bands = await Promise.all(garments.map(({ name }) => weave(name)))
  const items = garments.map((garment, i) => {
    const blank = i === garments.length - 1
    const phase = 1.9 + i * 0.12 // nearly the same folds, so neighbours lie flat against each other
    const wave = { value: 0 }
    const lag = { value: 0 }
    const cloth = (color: THREE.ColorRepresentation, map: THREE.Texture | null = null) => {
      const material = new THREE.MeshPhysicalMaterial({
        color,
        map,
        side: THREE.DoubleSide,
        roughness: 0.86,
        bumpMap: knit,
        bumpScale: 0.35,
        sheen: 0.35,
        sheenRoughness: 0.55,
        sheenColor: new THREE.Color(garment.colour).lerp(new THREE.Color('#ffffff'), 0.5),
      })
      // the hem trails behind the shoulders
      material.onBeforeCompile = (shader) => {
        Object.assign(shader.uniforms, { wave, lag })
        shader.vertexShader = `uniform float wave;\nuniform float lag;\n${shader.vertexShader}`.replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
          float low = 1.0 - clamp(position.y / ${TOP}, 0.0, 1.0);
          transformed.z += sin(position.x * 7.0 + wave) * 0.014 * low + lag * low * low;`,
        )
      }
      return material
    }
    const plain = cloth(garment.colour)
    const rib = cloth(new THREE.Color(garment.colour).lerp(new THREE.Color(garment.ink), 0.22))

    const wear = new THREE.Group()
    wear.position.y = -DROP - TOP
    const body = bodyRings(phase)
    const printed = [true, false].map((front) => cloth('#ffffff', paintCloth(garment, font, front, blank, bands[i]!)))
    const neck = new THREE.CatmullRomCurve3(body.at(-1)!.filter((_, n) => n % 4 === 0), true)
    wear.add(new THREE.Mesh(loft(body), printed), new THREE.Mesh(new THREE.TubeGeometry(neck, 64, 0.017, 10, true), rib))
    const long = garment.cut !== 'tee'
    for (const way of [-1, 1]) {
      const sleeve = sleeveRings(way, long, phase)
      wear.add(new THREE.Mesh(loft(sleeve), [plain, plain]), new THREE.Mesh(loft(swell(sleeve.slice(0, long ? 4 : 2), 0.004)), [rib, rib]))
    }
    if (garment.cut === 'hoodie') {
      const hood = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), plain)
      hood.scale.set(0.23, 0.115, 0.085)
      hood.position.set(0, 1.165, -0.085)
      hood.rotation.x = 0.35
      wear.add(hood)
      for (const way of [-1, 1]) wear.add(new THREE.Mesh(tube([[way * 0.07, 1.16, 0.075], [way * 0.085, 1.06, 0.09], [way * 0.08, 0.93, 0.108]], 0.0075), rib))
    }

    const turned = new THREE.Group()
    turned.add(new THREE.Mesh(hook, steel), new THREE.Mesh(shoulders, wood), wear)
    const group = new THREE.Group()
    group.add(turned)
    scene.add(group)
    return { group, turned, wave, lag, goal: 0, x: 0, speed: 0, swing: 0, rate: 0, out: 0, turn: ASIDE, born: false, folds: 1 + i * 0.12 }
  })
  scene.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return
    object.castShadow = object !== wall && object !== floor
    object.receiveShadow = true
  })

  const boxes = [...host.querySelectorAll<HTMLElement>('li')]
  const size = { w: 0, h: 0, garment: 1 }
  const look = { x: 0, goal: 0 }
  let chosen = 0
  let led: number | null = null
  let pointed: number | null = null
  let over: number | null = null // the one that shows its back
  let time = 0
  let calm = false
  let onScreen = false
  let gone = false
  let previous = 0
  let running = false
  let until = 0 // the list may still be moving its boxes

  /** Returns whether anything is still on its way. */
  const render = (dt: number) => {
    if (!size.w) return false
    const ease = (from: number, to: number, speed: number) => (calm ? to : damp(from, to, speed, dt))
    time += dt
    look.x = ease(look.x, calm ? 0 : look.goal, 3)
    camera.position.set(look.x * 130, 190, DISTANCE)
    camera.lookAt(0, 0, 0)

    if (dt) measure()
    let busy = time < until || Math.abs(look.x - look.goal) > 0.002
    items.forEach((item, i) => {
      const near = pointed === null && led !== null ? clamp(1 - Math.abs(i - led), 0, 1) : i === (pointed ?? chosen) ? 1 : 0
      const on = near > 0.5
      // they are pushed along the rail from the right, one after the other
      item.born ||= calm || time > i * 0.11
      const before = item.x
      item.x = ease(item.x, item.born ? item.goal : size.w * 0.5 + size.garment, on ? 8 : 6.5)
      item.out = ease(item.out, near, 9)
      const facing = lerp(ASIDE, -0.1 + look.x * 0.12 + (i === over ? Math.PI : 0), near)
      item.turn = ease(item.turn, facing, 6)

      // moving along the rail makes it swing
      if (calm || !dt) item.swing = item.rate = item.speed = 0
      else {
        const speed = (item.x - before) / dt / size.garment
        item.rate += clamp((speed - item.speed) * 0.55, -1.2, 1.2) - (item.swing * 46 + item.rate * 4.2) * dt
        item.speed = speed
        item.swing = clamp(item.swing + item.rate * dt, -0.4, 0.4)
        item.folds += (Math.abs(speed) * 0.7 + Math.abs(item.rate)) * dt
      }
      busy ||= !item.born || Math.abs(item.x - item.goal) > 0.2 || Math.abs(item.out - near) > 0.002 || Math.abs(item.turn - facing) > 0.002 || Math.abs(item.swing) > 0.0008 || Math.abs(item.rate) > 0.004
      item.group.position.x = item.x
      item.group.position.z = item.out * 34
      item.group.rotation.z = -item.swing
      item.group.scale.setScalar(size.garment * (1 + item.out * 0.05))
      item.turned.rotation.y = item.turn
      item.wave.value = item.folds
      item.lag.value = item.swing * 0.25 * Math.sin(item.turn)
    })
    renderer.render(scene, camera)
    return busy
  }
  const stop = () => {
    running = false
    renderer.setAnimationLoop(null)
  }
  /** Runs until every garment hangs still, then rests. */
  const wake = () => {
    if (gone) return
    if (calm) {
      stop()
      measure()
      render(0)
      return
    }
    until = time + 0.6
    if (running || !onScreen || document.hidden) return
    running = true
    previous = performance.now()
    renderer.setAnimationLoop((now) => {
      const dt = clamp((now - previous) / 1000, 0.001, 0.05)
      previous = now
      if (!render(dt)) stop()
    })
  }
  const sync = () => (document.hidden ? stop() : wake())

  /** Reads where the list wants each garment. */
  const measure = () => {
    const area = host.getBoundingClientRect()
    items.forEach((item, i) => {
      const box = boxes[i]!.getBoundingClientRect()
      item.goal = box.left + box.width / 2 - area.left - area.width / 2
    })
  }
  const layout = () => {
    size.w = host.clientWidth
    size.h = host.clientHeight
    if (!size.w || !size.h || gone) return
    renderer.setSize(size.w, size.h)
    // one unit is about one CSS pixel where the garments hang
    camera.aspect = size.w / size.h
    camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(size.h / 2 / DISTANCE))
    camera.updateProjectionMatrix()
    const wide = Math.min(size.w * 0.56, WIDEST)
    host.style.setProperty('--wide', `${wide}px`)
    measure()
    size.garment = Math.min(wide / SPAN, (size.h - RAIL - Math.min(BELOW, size.h * 0.27)) / (TOP + DROP))

    const top = size.h / 2 - RAIL
    const ground = -size.h / 2 + 34
    const edge = size.w / 2 - 22
    const tall = top - ground - 16
    rail.position.y = top
    rail.scale.set(6, edge * 2, 6)
    bar.position.y = ground + 46
    floor.position.y = ground
    bar.scale.set(4, edge * 2, 4)
    for (const { way, group, post, foot, wheels } of stands) {
      group.position.set(way * edge, top, 0)
      post.scale.set(6.5, tall, 6.5)
      post.position.y = -tall / 2
      foot.position.y = -tall
      for (const mesh of wheels) mesh.position.y = -tall - 8
    }
    for (const item of items) {
      item.group.position.y = top
      if (!item.born) item.x = size.w * 0.5 + size.garment
    }
    const reach = Math.max(size.w, size.h) * 0.62
    Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 200, far: 3200 })
    sun.shadow.camera.updateProjectionMatrix()
    render(0)
    wake()
  }

  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    const area = host.getBoundingClientRect()
    look.goal = ((event.clientX - area.left) / area.width) * 2 - 1
    wake()
  }
  const onLeave = () => {
    look.goal = 0
    wake()
  }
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
    host.removeEventListener('pointermove', onMove)
    host.removeEventListener('pointerleave', onLeave)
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
  host.addEventListener('pointermove', onMove)
  host.addEventListener('pointerleave', onLeave)
  document.addEventListener('visibilitychange', sync)
  host.prepend(canvas)
  // hides the flat garments
  host.dataset.scene = 'on'
  resize.observe(host)
  visibility.observe(host)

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
    turn: (index) => {
      over = index
      wake()
    },
    point: (index) => {
      pointed = index
      wake()
    },
    dispose,
  }
}
