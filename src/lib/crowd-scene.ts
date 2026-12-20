import * as THREE from 'three'
import type { Chart } from '@/content'
import { lionGeometry } from './book-ornaments'
import { release, roomLight } from './three-kit'
import type { Scene } from './use-scene'

const { clamp, damp, degToRad, lerp } = THREE.MathUtils

const OURS = '#f2b84b'
const SHADES = ['#1b1b1d', '#4a4a4e', '#b4b4b6'] // the front group is the darkest
const GAP = 1.16 // from one block to the next
const ROW = 2.1 // from one row to the next, with room for its name
const TIME = 0.95 // seconds a block is on its way
const WAIT = 0.013 // each starts a little after the one before it
const ELEVATION = degToRad(39)
const VIEW = 24

export type CrowdScene = Scene & {
  /** Puts everything between two steps: 1.5 is halfway from the second to the third. Null lets it move by itself again. */
  walk: (place: number | null) => void
}

/** A block: the middle of its foot, its size and its colour. Size 0 is not there. */
type Block = { x: number; z: number; w: number; h: number; d: number; colour: string }
type Label = { text: string; x: number; y: number; z: number }
/** `side` is the angle it is seen from, in degrees. */
type Plan = { blocks: Block[]; labels: Label[]; round: boolean; photo: boolean; side: number }

const block = (x: number, z: number, h: number, colour: string, w = 1, d = w): Block => ({ x, z, w, h, d, colour })

/** The best at the back on a podium, the others lower and in front of them. */
function podium({ groups, ranked }: Chart): Plan {
  const ours: Block[] = []
  const others: Block[] = []
  const labels: Label[] = []
  let z = -ROW * (groups.length - 1) * 0.6
  groups.forEach(({ label, count, ours: mine }, g) => {
    const first = g === 0
    const across = Math.min(count, 7)
    for (let i = 0; i < count; i++) {
      // first in the middle, second on the left and third on the right, or side by side when nobody said who was first
      const x = first && ranked ? [0, -GAP, GAP][i]! : ((i % across) - (across - 1) / 2) * GAP
      const height = first ? (ranked ? [2.5, 2, 1.55][i]! : 1.7) : g === 1 && groups.length > 2 ? 0.85 : 0.34
      const at = block(x, z + Math.floor(i / across) * GAP, height, i === mine ? OURS : SHADES[g]!)
      ;(i === mine ? ours : others).push(at)
    }
    z += (Math.ceil(count / across) - 1) * GAP
    labels.push(first ? { text: label, x: 0, y: ranked ? 3.1 : 2.6, z } : { text: label, x: 0, y: 0, z: z + 1.1 })
    z += g === 1 ? ROW + 0.45 : ROW
  })
  return { blocks: [...ours, ...others], labels, round: false, photo: false, side: ranked ? -17 : 15 }
}

/** People in curved rows, with our own in front. */
function audience({ groups: [us, rest] }: Chart): Plan {
  const size = 0.8
  const blocks = Array.from({ length: us!.count }, (_, i) => block((i - (us!.count - 1) / 2) * 1.02, 1.75, size, OURS, size))
  const rows = [11, 14, 17]
  rows.forEach((count, row) => {
    const radius = 3.5 + row * 1.04
    for (let i = 0; i < count && blocks.length < us!.count + rest!.count; i++) {
      const angle = degToRad(lerp(-64, 64, i / (count - 1)))
      blocks.push(block(Math.sin(angle) * radius, 2.1 - Math.cos(angle) * radius, size, SHADES[row === 0 ? 0 : 1]!, size))
    }
  })
  return { blocks, labels: [{ text: us!.label, x: 0, y: 0, z: 2.75 }, { text: rest!.label, x: 0, y: 1.5, z: -3.5 }], round: true, photo: false, side: 12 }
}

/** Teams round a table, numbered like the hours of a clock. */
function ring({ groups: [all] }: Chart): Plan {
  const hour = (i: number) => {
    const angle = ((i + 1) / all!.count) * Math.PI * 2
    return block(Math.sin(angle) * 3.7, -Math.cos(angle) * 3.3, 0.95, i === all!.ours ? OURS : SHADES[0]!)
  }
  const order = Array.from({ length: all!.count }, (_, i) => i).sort((a, b) => Number(b === all!.ours) - Number(a === all!.ours))
  return { blocks: order.map(hour), labels: [{ text: all!.label, x: 0, y: 0, z: 0 }], round: false, photo: false, side: 24 }
}

const SHAPES = { podium, audience, ring }

/** A page standing on our block, for a step without a crowd. */
const page: Plan = { blocks: [block(0, 0.35, 0.42, OURS, 5.9, 1.5)], labels: [], round: false, photo: true, side: -20 }

/**
 * A box with rounded edges, cut finely enough all over to become a ball. Three's own has points only
 * at the corners.
 */
function softBox(radius: number) {
  const CORNER = 4
  const FACE = 8
  const cuts = CORNER * 2 + FACE
  const geometry = new THREE.BoxGeometry(1, 1, 1, cuts, cuts, cuts)
  const flat = 0.5 - radius
  // most of the cuts go to the edges, where the box bends
  const place = (value: number) => {
    const cut = Math.round((value + 0.5) * cuts)
    if (cut < CORNER) return -0.5 + (cut / CORNER) * radius
    if (cut > cuts - CORNER) return 0.5 - ((cuts - cut) / CORNER) * radius
    return -flat + ((cut - CORNER) / FACE) * flat * 2
  }
  const { position, normal } = geometry.attributes as { position: THREE.BufferAttribute; normal: THREE.BufferAttribute }
  const point = new THREE.Vector3()
  const inner = new THREE.Vector3()
  for (let i = 0; i < position.count; i++) {
    point.fromBufferAttribute(position, i)
    point.set(place(point.x), place(point.y), place(point.z))
    inner.copy(point).clampScalar(-flat, flat)
    point.sub(inner).normalize()
    normal.setXYZ(i, point.x, point.y, point.z)
    point.multiplyScalar(radius).add(inner)
    position.setXYZ(i, point.x, point.y, point.z)
  }
  return geometry
}

/** Where the camera stands for an angle: one unit from the middle. */
const standpoint = (side: number) => {
  const angle = degToRad(side)
  return new THREE.Vector3(Math.sin(angle) * Math.cos(ELEVATION), Math.sin(ELEVATION), Math.cos(angle) * Math.cos(ELEVATION))
}

/** The middle of an arrangement as the camera sees it, and half of how wide and how high it is. */
function measure({ blocks, labels, photo, side }: Plan, pageHeight: number) {
  const toward = standpoint(side)
  const right = new THREE.Vector3(0, 1, 0).cross(toward).normalize()
  const up = toward.clone().cross(right)
  const points = blocks.flatMap(({ x, z, w, h, d }) => [-1, 1].flatMap((i) => [-1, 1].flatMap((j) => [0, h].map((y) => new THREE.Vector3(x + (i * w) / 2, y, z + (j * d) / 2)))))
  for (const { x, y, z } of labels) points.push(new THREE.Vector3(x, y, z).addScaledVector(up, 0.35), new THREE.Vector3(x, y, z).addScaledVector(up, -0.35))
  if (photo) points.push(new THREE.Vector3(-2.8, pageHeight, 0), new THREE.Vector3(2.8, pageHeight, 0))
  const across = points.map((point) => point.dot(right))
  const along = points.map((point) => point.dot(up))
  const [left, far, low, high] = [Math.min(...across), Math.max(...across), Math.min(...along), Math.max(...along)]
  const middle = new THREE.Vector3().addScaledVector(right, (left + far) / 2).addScaledVector(up, (low + high) / 2)
  return { middle, wide: (far - left) / 2, tall: (high - low) / 2 }
}

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)

/**
 * Blocks that rebuild themselves for every step: teams as boxes, people as balls, ours in saffron with
 * the lion on it. It draws only while something moves. Throws when the browser has no WebGL.
 */
export async function createCrowdScene(host: HTMLElement, charts: (Chart | undefined)[], photo: string, onLost: () => void): Promise<CrowdScene> {
  const plans = charts.map((chart) => (chart ? SHAPES[chart.shape](chart) : page))
  const most = Math.max(...plans.map((plan) => plan.blocks.length))
  const picture = await new THREE.TextureLoader().loadAsync(photo)
  picture.colorSpace = THREE.SRGBColorSpace
  picture.anisotropy = 8

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  const { domElement: canvas } = renderer
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.toneMapping = THREE.NeutralToneMapping
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  canvas.className = 'crowd-canvas'

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(VIEW, 1, 1, 80)
  const environment = roomLight(renderer)
  scene.environment = environment.texture
  scene.environmentIntensity = 0.75
  const sun = new THREE.DirectionalLight('#fff4e2', 2.3)
  sun.position.set(-5, 9, 5)
  sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
  sun.shadow.normalBias = 0.03
  sun.shadow.radius = 5
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 26 })
  scene.add(sun)
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ opacity: 0.2 }))
  floor.receiveShadow = true
  scene.add(floor)

  // a box whose corners can all be pushed out to a ball
  const round = { value: 0 }
  const soften = (shader: THREE.WebGLProgramParametersWithUniforms) => {
    shader.uniforms.round = round
    shader.vertexShader = `uniform float round;\n${shader.vertexShader}`
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal = normalize(mix(objectNormal, position, round));')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed = mix(transformed, normalize(position) * 0.5, round);')
  }
  const skin = new THREE.MeshPhysicalMaterial({ roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.3 })
  skin.onBeforeCompile = soften
  const shade = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking })
  shade.onBeforeCompile = soften
  const blocks = new THREE.InstancedMesh(softBox(0.09), skin, most)
  blocks.customDepthMaterial = shade
  blocks.castShadow = blocks.receiveShadow = true
  blocks.frustumCulled = false // they move about, and all of them are always in view
  const lion = new THREE.Mesh(lionGeometry(), new THREE.MeshStandardMaterial({ color: '#17130a', roughness: 0.6 }))
  const ratio = picture.image.height / picture.image.width
  const screen = new THREE.Mesh(new THREE.BoxGeometry(5.6, 5.6 * ratio, 0.12).translate(0, (5.6 * ratio) / 2, 0), [
    ...Array.from({ length: 4 }, () => new THREE.MeshStandardMaterial({ color: '#1b1b1d', roughness: 0.5 })),
    new THREE.MeshBasicMaterial({ map: picture, toneMapped: false }),
    new THREE.MeshStandardMaterial({ color: '#1b1b1d' }),
  ])
  screen.castShadow = true
  scene.add(blocks, lion, screen)

  const tags = document.createElement('div')
  tags.className = 'crowd-tags'

  type State = { from: Float32Array; to: Float32Array; now: Float32Array; was: THREE.Color; will: THREE.Color; is: THREE.Color }
  const states: State[] = Array.from({ length: most }, (_, i) => {
    const rest = new Float32Array([((i % 9) - 4) * GAP, (Math.floor(i / 9) - 2) * GAP, 0, 0, 0])
    return { from: rest.slice(), to: rest.slice(), now: rest.slice(), was: new THREE.Color(), will: new THREE.Color(), is: new THREE.Color() }
  })
  const matrix = new THREE.Matrix4()
  const spot = new THREE.Vector3()
  const size = new THREE.Vector3()
  const level = new THREE.Quaternion()
  const look = { x: 0, goal: 0 }
  const toward = new THREE.Vector3()
  const facing = new THREE.Quaternion()
  const frame = { w: 0, h: 0 }
  let labels: { element: HTMLElement; at: THREE.Vector3 }[] = []
  let plan = plans[0]!
  let chosen = -1
  let nearest = 0
  let time = 0 // since the last step
  let turn = { from: 0, to: 0 } // how round the blocks are
  let stand = { from: 0, to: 0 } // how far the page has come up
  const views = plans.map((one) => measure(one, 0.42 + 5.6 * ratio))
  const view = { from: { ...views[0]!, middle: views[0]!.middle.clone() }, to: views[0]!, middle: views[0]!.middle.clone(), wide: views[0]!.wide, tall: views[0]!.tall }
  let side = { from: plans[0]!.side, to: plans[0]!.side, now: plans[0]!.side } // where it is seen from, in degrees
  let led: number | null = null // where the scrolling has it, when it does
  let between = -1 // the step it is coming from then
  let calm = false
  let onScreen = false
  let gone = false
  let running = false
  let previous = 0
  const whole = TIME + most * WAIT

  const render = (dt: number) => {
    if (!frame.w) return
    if (led === null) time = calm ? whole : time + dt
    look.x = calm ? 0 : damp(look.x, look.goal, 4, dt)
    const all = ease(clamp(time / TIME, 0, 1))
    view.middle.lerpVectors(view.from.middle, view.to.middle, all)
    view.wide = lerp(view.from.wide, view.to.wide, all)
    view.tall = lerp(view.from.tall, view.to.tall, all)
    // what is nearer looks larger, so there is some room to spare
    // halfway between two steps some are still far out, so it steps back a little
    const back = led === null ? 1 : 1 + Math.sin(all * Math.PI) * 0.65
    const distance = (back * Math.max(view.wide / camera.aspect, view.tall) * 1.25) / Math.tan(degToRad(VIEW / 2))
    side.now = lerp(side.from, side.to, all)
    camera.position.copy(standpoint(side.now + look.x * 9)).multiplyScalar(distance).add(view.middle)
    camera.lookAt(view.middle)
    camera.updateMatrixWorld()

    round.value = lerp(turn.from, turn.to, all)
    states.forEach((state, i) => {
      const t = clamp((time - i * WAIT) / TIME, 0, 1)
      const p = ease(t)
      for (let k = 0; k < 5; k++) state.now[k] = lerp(state.from[k]!, state.to[k]!, p)
      const [x, z, w, h, d] = state.now as unknown as [number, number, number, number, number]
      // further ones hop higher
      const hop = Math.sin(t * Math.PI) * Math.min(1.5, Math.hypot(state.to[0]! - state.from[0]!, state.to[1]! - state.from[1]!) * 0.35)
      spot.set(x, h / 2 + hop, z)
      blocks.setMatrixAt(i, matrix.compose(spot, level, size.set(w, Math.max(h, 0.0001), d)))
      blocks.setColorAt(i, state.is.lerpColors(state.was, state.will, p))
      if (i) return
      // the lion rides on the front of our box, and on the side of our ball that can be seen
      const wide = Math.min(h, w, 1) * lerp(0.76, 0.6, round.value)
      toward.copy(camera.position).sub(spot).normalize()
      lion.position.set(x, h / 2 + hop, z + d / 2 + 0.004).lerp(spot.addScaledVector(toward, (h / 2) * 0.97), round.value)
      lion.quaternion.copy(level).slerp(facing.copy(camera.quaternion), round.value)
      lion.scale.set(wide, wide, 0.5)
    })
    blocks.instanceMatrix.needsUpdate = true
    blocks.instanceColor!.needsUpdate = true
    const up = lerp(stand.from, stand.to, all)
    screen.visible = up > 0.01
    screen.scale.set(1, Math.max(up, 0.001), 1)
    screen.position.set(0, 0.42, -0.05)

    const shown = led === null ? clamp((time - TIME * 0.7) / 0.3, 0, 1) : clamp(Math.abs((led % 1) - 0.5) * 8 - 2.6, 0, 1)
    for (const { element, at } of labels) {
      spot.copy(at).project(camera)
      element.style.transform = `translate(${(((spot.x + 1) / 2) * frame.w).toFixed(1)}px, ${(((1 - spot.y) / 2) * frame.h).toFixed(1)}px) translate(-50%, -50%)`
      element.style.opacity = shown.toFixed(2)
    }
    renderer.render(scene, camera)
  }

  const stop = () => {
    running = false
    renderer.setAnimationLoop(null)
  }
  /** Runs until everything has arrived, then rests. */
  const wake = () => {
    if (gone) return
    if (calm) {
      stop()
      return render(0)
    }
    if (running || !onScreen || document.hidden) return
    running = true
    previous = performance.now()
    renderer.setAnimationLoop((now) => {
      const dt = clamp((now - previous) / 1000, 0, 0.05)
      previous = now
      render(dt)
      if ((led !== null || time > whole) && Math.abs(look.x - look.goal) < 0.002) stop()
    })
  }

  const layout = () => {
    frame.w = host.clientWidth
    frame.h = host.clientHeight
    if (!frame.w || !frame.h || gone) return
    renderer.setSize(frame.w, frame.h)
    camera.aspect = frame.w / frame.h
    camera.updateProjectionMatrix()
    render(0)
  }

  const write = (one: Plan) => {
    labels = one.labels.map(({ text, x, y, z }) => {
      const element = document.createElement('span')
      element.textContent = text
      return { element, at: new THREE.Vector3(x, y, z) }
    })
    tags.replaceChildren(...labels.map(({ element }) => element))
  }

  const walk = (place: number | null) => {
    if (gone || (place === null && led === null)) return
    if (place === null) {
      // it stays at the nearest step, and moves by itself from there
      led = null
      between = -1
      chosen = -1
      return choose(nearest)
    }
    led = clamp(place, 0, plans.length - 1)
    const step = Math.min(Math.floor(led), plans.length - 2)
    if (step !== between) {
      between = step
      const [a, b] = [plans[step]!, plans[step + 1]!]
      states.forEach((state, i) => {
        // whoever is missing on one side grows out of the spot on the other
        const [one, two] = [a.blocks[i], b.blocks[i]]
        const spots = [one, two].map((it, side) => {
          const other = side ? one : two
          return it ? [it.x, it.z, it.w, it.h, it.d] : [other?.x ?? 0, other?.z ?? 0, 0, 0, 0]
        })
        state.from.set(spots[0]!)
        state.to.set(spots[1]!)
        state.was.set((one ?? two)?.colour ?? OURS)
        state.will.set((two ?? one)?.colour ?? OURS)
      })
      turn = { from: a.round ? 1 : 0, to: b.round ? 1 : 0 }
      stand = { from: a.photo ? 1 : 0, to: b.photo ? 1 : 0 }
      view.from = views[step]!
      view.to = views[step + 1]!
      side = { ...side, from: a.side, to: b.side }
    }
    time = (led - step) * whole
    const near = Math.round(led)
    if (near !== nearest || !labels.length) write(plans[near]!)
    nearest = chosen = near
    if (onScreen) render(0)
  }

  const choose = (index: number) => {
    if (led !== null || index === chosen || !plans[index]) return
    nearest = index
    const opening = chosen < 0
    chosen = index
    plan = plans[index]!
    time = opening ? whole : 0
    states.forEach((state, i) => {
      state.from.set(state.now)
      state.was.copy(state.is)
      const next = plan.blocks[i]
      // one that is not needed sinks where it stands
      if (next) state.to.set([next.x, next.z, next.w, next.h, next.d])
      else state.to.set([state.now[0]!, state.now[1]!, 0, 0, 0])
      // one that was not there grows from the spot it is needed at
      if (next && state.now[2]! < 0.01) state.from.set([next.x, next.z, 0, 0, 0])
      if (next) state.will.set(next.colour)
      if (next && state.now[2]! < 0.01) state.was.copy(state.will)
    })
    turn = { from: round.value, to: plan.round ? 1 : 0 }
    stand = { from: screen.visible ? screen.scale.y : 0, to: plan.photo ? 1 : 0 }
    view.from = { middle: view.middle.clone(), wide: view.wide, tall: view.tall }
    view.to = views[index]!
    side = { ...side, from: side.now, to: plan.side }
    write(plan)
    if (onScreen) wake()
    else render(0)
  }

  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse' || calm) return
    const area = host.getBoundingClientRect()
    look.goal = ((event.clientX - area.left) / area.width) * 2 - 1
    wake()
  }
  const onLeave = () => {
    look.goal = 0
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
    host.removeEventListener('pointermove', onMove)
    host.removeEventListener('pointerleave', onLeave)
    document.removeEventListener('visibilitychange', sync)
    canvas.removeEventListener('webglcontextlost', lost)
    delete host.dataset.scene
    canvas.remove()
    tags.remove()
    shade.dispose()
    environment.dispose()
    release(renderer, scene)
  }
  function lost() {
    dispose()
    onLost()
  }

  // the graphics card gets everything ready before anything is shown
  states.forEach((_, i) => blocks.setColorAt(i, skin.color))
  await renderer.compileAsync(scene, camera)

  canvas.addEventListener('webglcontextlost', lost)
  host.addEventListener('pointermove', onMove)
  host.addEventListener('pointerleave', onLeave)
  document.addEventListener('visibilitychange', sync)
  host.append(canvas, tags)
  choose(0)
  // hides the flat version
  host.dataset.scene = 'on'
  resize.observe(host)
  visibility.observe(host)

  return {
    setCalm: (next) => {
      calm = next
      wake()
    },
    choose,
    walk,
    dispose,
  }
}
