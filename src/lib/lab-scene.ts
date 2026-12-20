import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { release, roomLight } from './three-kit'
import type { Scene } from './use-scene'

const { clamp, damp, degToRad, lerp } = THREE.MathUtils

// The lab is seen from the front, a little from the left, so the side of the
// target that Kali looks at is in view.
const PITCH = 0.66 // from one cell to the next
const CELL = 0.6
const TRAY = { x: 5.75, z: 4, wall: 0.42, thick: 0.16 } // half sizes: your computer
const CASE = { x: 4.75, z: 2.75, wall: 3.3 } // VirtualBox, in glass
const FLOOR = 0.14 // of the case
const KALI = { x: -2.95, wide: 4, high: 4, deep: 4 }
const TARGET = { x: 3.1, wide: 2, high: 4, deep: 5 }
/** The holes in the target: how high and how far back. One for every entry of the list, and no two share a side. */
const HOLES = [[3, 4], [3, 2], [3, 0], [2, 3], [2, 1], [1, 4], [1, 2], [1, 0], [0, 3], [0, 1]] as const
/** Your own files, in the tray but outside the glass: along the front, and how high they are stacked. */
const FILES = [2, 1, 2, 1, 1] as const
const STRAYS = 6 // cells that tried to get out
const VIEW = 24
const TILT = degToRad(31)
const TURN = [degToRad(-18), degToRad(-36)] as const // from the empty tray to the finished lab
const PACE = 1.1 // steps a second, where no scrolling leads it
const FLIGHT = 0.9 // seconds, for a test that is sent again
const GRAVITY = 15

const part = (value: number, from: number, to: number) => clamp((value - from) / (to - from), 0, 1)
const landing = (t: number) => 1 - (1 - t) ** 3
const glide = (t: number) => t * t * (3 - 2 * t)

export type LabPart = 'host' | 'box' | 'kali' | 'target' | 'owasp'
export type LabScene = Scene & {
  /** Where scrolling has it: 2.5 is halfway from Kali to the target. Null gives it back to `choose`. */
  walk: (place: number | null) => void
  /** Pulls out the cell of one entry of the list, or none. */
  point: (index: number | null) => void
  /** Sends the test for one entry again. */
  send: (index: number) => void
  /** Throws a cell at the glass. It does not get out. */
  escape: () => void
}

/**
 * The practice lab as a box in a box. The open tray is your computer, the glass case in it is VirtualBox, and
 * the two systems inside are built from cells. The target has ten holes, one for every entry of the OWASP Top
 * Ten; the tests that leave Kali find them. `labels` are buttons of the page, put where they belong. It draws
 * only while something moves. Throws when the browser has no WebGL.
 */
export async function createLabScene(host: HTMLElement, labels: Record<LabPart, HTMLElement>, names: readonly string[], onPoint: (index: number | null) => void, onLost: () => void): Promise<LabScene> {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  const { domElement: canvas } = renderer
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.toneMapping = THREE.NeutralToneMapping
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  canvas.className = 'lab-canvas'
  canvas.setAttribute('aria-hidden', 'true')

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(VIEW, 1, 1, 120)
  const environment = roomLight(renderer)
  scene.environment = environment.texture
  scene.environmentIntensity = 0.35
  const sun = new THREE.DirectionalLight('#fff6e8', 2.3)
  sun.position.set(-7, 11, 7)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.normalBias = 0.03
  sun.shadow.radius = 4
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 32 })
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(60, 60).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ opacity: 0.2 }))
  ground.position.y = -0.3
  ground.receiveShadow = true
  scene.add(sun, new THREE.HemisphereLight('#ffffff', '#bdbab4', 1.5), ground)

  const block = (parent: THREE.Object3D, material: THREE.Material, size: [number, number, number], at: [number, number, number]) => {
    const mesh = new THREE.Mesh(new RoundedBoxGeometry(...size, 3, Math.min(0.05, ...size.map((side) => side * 0.45))), material)
    mesh.position.set(...at)
    mesh.castShadow = mesh.receiveShadow = true
    parent.add(mesh)
  }

  // your computer: a tray
  const dark = new THREE.MeshStandardMaterial({ color: '#1b1b1b', roughness: 0.62 })
  block(scene, dark, [TRAY.x * 2, 0.3, TRAY.z * 2], [0, -0.15, 0])
  for (const way of [-1, 1]) {
    block(scene, dark, [TRAY.x * 2, TRAY.wall + 0.3, TRAY.thick], [0, TRAY.wall / 2 - 0.15, way * (TRAY.z - TRAY.thick / 2)])
    block(scene, dark, [TRAY.thick, TRAY.wall + 0.3, TRAY.z * 2], [way * (TRAY.x - TRAY.thick / 2), TRAY.wall / 2 - 0.15, 0])
  }

  // VirtualBox: a pale floor, and glass held by thin bars
  const box = new THREE.Group()
  const bar = new THREE.MeshStandardMaterial({ color: '#b3b0aa', roughness: 0.5 })
  block(box, new THREE.MeshStandardMaterial({ color: '#e6e4df', roughness: 0.8 }), [CASE.x * 2, FLOOR, CASE.z * 2], [0, FLOOR / 2, 0])
  for (const way of [-1, 1]) {
    block(box, bar, [0.07, 0.07, CASE.z * 2], [way * CASE.x, CASE.wall, 0])
    block(box, bar, [CASE.x * 2, 0.07, 0.07], [0, CASE.wall, way * CASE.z])
    for (const z of [-1, 1]) block(box, bar, [0.07, CASE.wall, 0.07], [way * CASE.x, CASE.wall / 2, z * CASE.z])
  }
  /** In the order front, right, back, left. They light up when something hits them. */
  const panes = [0, 1, 2, 3].map((i) => {
    const material = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.08, transparent: true, opacity: 0.13, depthWrite: false, side: THREE.DoubleSide })
    const pane = new THREE.Mesh(new THREE.PlaneGeometry((i % 2 ? CASE.z : CASE.x) * 2, CASE.wall), material)
    pane.rotation.y = (i * Math.PI) / 2
    pane.position.set([0, CASE.x, 0, -CASE.x][i]!, CASE.wall / 2, [CASE.z, 0, -CASE.z, 0][i]!)
    box.add(pane)
    return { material, hit: 0 }
  })
  scene.add(box)

  const files = FILES.flatMap((high, i) => Array.from({ length: high }, (_, j) => new THREE.Vector3(1.9 + i * 0.6, CELL / 2 + j * PITCH, (CASE.z + TRAY.z - TRAY.thick) / 2)))

  // the two systems, the tests and the strays are all made of the same cell
  const build = ({ x, wide, high, deep }: typeof KALI, isHole: (i: number, j: number, k: number) => boolean) => {
    const homes: THREE.Vector3[] = []
    for (let j = 0; j < high; j++)
      for (let k = 0; k < deep; k++)
        for (let i = 0; i < wide; i++)
          if (!isHole(i, j, k)) homes.push(new THREE.Vector3(x + (i - (wide - 1) / 2) * PITCH, FLOOR + CELL / 2 + j * PITCH, (k - (deep - 1) / 2) * PITCH))
    return homes
  }
  const kali = build(KALI, () => false)
  const target = build(TARGET, (i, j, k) => i === 0 && HOLES.some(([high, back]) => high === j && back === k))
  const tests = HOLES.map(([high, back], i) => {
    const y = FLOOR + CELL / 2 + high * PITCH
    return {
      from: new THREE.Vector3(KALI.x + ((KALI.wide - 1) / 2) * PITCH, y, clamp(back - 2, -1.5, 1.5) * PITCH),
      to: new THREE.Vector3(TARGET.x - ((TARGET.wide - 1) / 2) * PITCH, y, (back - 2) * PITCH),
      start: (i / HOLES.length) * 0.6, // the first on the list goes first
      again: 1, // how far a test that was sent again has come
      out: 0,
    }
  })
  const strays = Array.from({ length: STRAYS }, () => ({ at: new THREE.Vector3(), speed: new THREE.Vector3(), turn: new THREE.Euler(), spin: new THREE.Vector3(), size: 0, live: false }))
  const TARGETS = kali.length
  const TESTS = TARGETS + target.length
  const LOOSE = TESTS + tests.length
  const OWN = LOOSE + STRAYS
  const cells = new THREE.InstancedMesh(new RoundedBoxGeometry(CELL, CELL, CELL, 3, 0.045), new THREE.MeshStandardMaterial({ roughness: 0.5 }), OWN + files.length)
  cells.castShadow = cells.receiveShadow = true
  cells.frustumCulled = false
  const tint = new THREE.Color()
  const paint = (first: number, count: number, colour: (i: number) => string) => {
    for (let i = 0; i < count; i++) cells.setColorAt(first + i, tint.set(colour(i)))
  }
  paint(0, kali.length, () => '#303030')
  paint(TARGETS, target.length, (i) => (target[i]!.x > TARGET.x ? '#6f6c67' : '#fbfaf8')) // dark behind, so a hole looks like one
  paint(TESTS, tests.length + STRAYS, () => '#f2b84b')
  paint(OWN, files.length, () => '#8f8c86')
  scene.add(cells)

  const makeTag = (className: string, text = '') => {
    const element = document.createElement('span')
    element.className = className
    element.textContent = text
    element.setAttribute('aria-hidden', 'true')
    return element
  }
  const tag = makeTag('lab-tag')
  tag.dataset.on = 'false'
  const filesTag = makeTag('lab-files', 'Your files')

  const size = { w: 0, h: 0 }
  const middle = new THREE.Vector3(0, 0.95, 0)
  const look = { x: 0, goal: 0 }
  const pointer = new THREE.Vector2()
  const ray = new THREE.Raycaster()
  const spot = new THREE.Vector3()
  const dummy = new THREE.Object3D()
  const anchors: Record<LabPart, THREE.Vector3> = {
    host: new THREE.Vector3(1.5 - TRAY.x, TRAY.wall / 2 - 0.15, TRAY.z),
    box: new THREE.Vector3(0, CASE.wall, -CASE.z),
    kali: new THREE.Vector3(KALI.x, FLOOR + KALI.high * PITCH + 0.8, 0),
    target: new THREE.Vector3(TARGET.x, FLOOR + TARGET.high * PITCH + 0.75, 0),
    owasp: new THREE.Vector3(0.1, FLOOR, 1.7),
  }
  let distance = 30
  let led: number | null = null
  let goal = 0
  let place = 0
  let pointed: number | null = null
  let thrown = 0
  let calm = false
  let onScreen = false
  let gone = false
  let running = false
  let previous = 0

  const aim = (turn: number, far: number) => {
    camera.position.set(Math.sin(turn) * Math.cos(TILT), Math.sin(TILT), Math.cos(turn) * Math.cos(TILT)).multiplyScalar(far).add(middle)
    camera.lookAt(middle)
    camera.updateMatrixWorld()
  }
  const put = (index: number, at: THREE.Vector3, scale: number) => {
    dummy.position.copy(at)
    dummy.scale.setScalar(scale)
    dummy.updateMatrix()
    cells.setMatrixAt(index, dummy.matrix)
  }
  /** A system is built from the floor up. */
  const raise = (homes: THREE.Vector3[], first: number, progress: number) => {
    dummy.rotation.set(0, 0, 0)
    homes.forEach((home, i) => {
      const late = (i / homes.length) * 0.6
      const t = part(progress, late, late + 0.4)
      put(first + i, spot.copy(home).setY(home.y + (1 - landing(t)) * 2.4), part(t, 0, 0.3))
    })
  }

  /** A stray flies, hits the glass, falls and comes to rest on a side. Returns whether anything still moves. */
  const tumble = (dt: number) => {
    const low = FLOOR + CELL / 2
    const [right, front] = [CASE.x - CELL / 2 - 0.05, CASE.z - CELL / 2 - 0.05]
    const back = (TARGET.deep / 2) * PITCH + CELL / 2 // the two systems stand behind it
    let moving = false
    for (const one of strays) {
      const { at, speed, spin, turn } = one
      const want = one.live && place > 1.6 && place < 2.6 ? 1 : 0 // they leave before the target is tested
      one.size = calm ? want : damp(one.size, want, 12, dt)
      if (Math.abs(one.size - want) > 0.004) moving = true
      else one.size = want
      if (one.size === 0) one.live = false
      if (!one.live || (at.y <= low && speed.lengthSq() < 0.02)) continue
      moving = true
      speed.y -= GRAVITY * dt
      at.addScaledVector(speed, dt)
      if (at.z > front && speed.z > 0) {
        at.z = front
        speed.z *= -0.5
        panes[0]!.hit = 1
      }
      if (at.z < back && speed.z < 0) {
        at.z = back
        speed.z *= -0.4
      }
      if (Math.abs(at.x) > right && at.x * speed.x > 0) {
        panes[at.x > 0 ? 1 : 3]!.hit = 1
        at.x = Math.sign(at.x) * right
        speed.x *= -0.5
      }
      if (at.y < low) {
        at.y = low
        speed.set(speed.x * 0.62, speed.y < -0.9 ? speed.y * -0.38 : 0, speed.z * 0.62)
        spin.multiplyScalar(0.45)
      }
      const flat = at.y < low + 0.2 ? 1 - Math.exp(-14 * dt) : 0
      for (const axis of ['x', 'z'] as const) {
        turn[axis] += spin[axis] * dt
        turn[axis] += (Math.round(turn[axis] / (Math.PI / 2)) * (Math.PI / 2) - turn[axis]) * flat
      }
    }
    // two that lie in the same place make room for each other, along the glass
    strays.forEach((one, i) => {
      for (const other of strays.slice(i + 1)) {
        const gap = other.at.x - one.at.x
        if (!one.live || !other.live || Math.abs(gap) >= PITCH || Math.abs(other.at.y - one.at.y) > CELL || Math.abs(other.at.z - one.at.z) > CELL) continue
        const push = ((PITCH - Math.abs(gap)) / 2) * Math.min(1, dt * 12) + 0.001
        const way = gap < 0 ? -1 : 1
        one.at.x = clamp(one.at.x - way * push, -right, right)
        other.at.x = clamp(other.at.x + way * push, -right, right)
        moving = true
      }
    })
    for (const pane of panes) {
      pane.hit = calm ? 0 : damp(pane.hit, 0, 5, dt)
      if (pane.hit > 0.01) moving = true
      pane.material.opacity = 0.13 + pane.hit * 0.25
    }
    return moving
  }

  /** Puts a word of the page where it belongs in the picture. */
  const write = (element: HTMLElement, at: THREE.Vector3) => {
    spot.copy(at).project(camera)
    const half = element.offsetWidth / 2
    const x = clamp(((spot.x + 1) / 2) * size.w, half, Math.max(half, size.w - half))
    element.style.transform = `translate(${x.toFixed(1)}px, ${(((1 - spot.y) / 2) * size.h).toFixed(1)}px) translate(-50%, -50%)`
  }

  /** Returns whether anything is still on its way. */
  const render = (dt: number) => {
    if (!size.w) return false
    dummy.rotation.set(0, 0, 0)
    files.forEach((file, i) => put(OWN + i, file, 0.94))
    const wanted = led ?? goal
    const pace = PACE * Math.max(1, Math.abs(wanted - place) * 1.6) // a long way goes quicker
    place = led !== null || calm ? wanted : place + clamp(wanted - place, -pace * dt, pace * dt)
    look.x = calm ? 0 : damp(look.x, look.goal, 4, dt)
    let busy = place !== wanted || Math.abs(look.x - look.goal) > 0.002
    aim(lerp(...TURN, glide(clamp(place / 4, 0, 1))) + look.x * 0.12, distance)

    const down = landing(part(place, 0.05, 0.95))
    box.position.y = (1 - down) * 3.4
    box.scale.setScalar(Math.max(0.001, part(down, 0, 0.5)))
    box.visible = down > 0
    raise(kali, 0, part(place, 1.05, 1.98))
    raise(target, TARGETS, part(place, 2.05, 2.98))

    const sent = part(place, 3.05, 3.98)
    tests.forEach((test, i) => {
      if (test.again < 1) {
        test.again = calm ? 1 : Math.min(1, test.again + dt / FLIGHT)
        busy = true
      }
      const t = glide(Math.min(part(sent, test.start, test.start + 0.4), test.again))
      const out = pointed === i && t === 1 ? 0.42 : 0
      test.out = calm ? out : damp(test.out, out, 14, dt)
      if (Math.abs(test.out - out) > 0.002) busy = true
      spot.lerpVectors(test.from, test.to, t)
      spot.y += Math.sin(t * Math.PI) * 0.3
      spot.x -= test.out
      dummy.rotation.set(0, 0, -t * Math.PI * 2)
      put(TESTS + i, spot, t === 0 ? 0 : 1)
    })
    if (tumble(dt)) busy = true
    strays.forEach(({ at, turn, size: scale }, i) => {
      dummy.rotation.copy(turn)
      put(LOOSE + i, at, scale)
    })
    cells.instanceMatrix.needsUpdate = true

    for (const id of Object.keys(anchors) as LabPart[]) write(labels[id], anchors[id])
    write(filesTag, dummy.position.set(files[0]!.x + 0.2, TRAY.wall / 2 - 0.17, TRAY.z))
    tag.dataset.on = String(pointed !== null && place > 3.9)
    if (pointed !== null) {
      const { to } = tests[pointed]!
      tag.textContent = names[pointed]!
      write(tag, dummy.position.set(to.x - 0.5, to.y + 0.75, to.z))
    }
    renderer.render(scene, camera)
    return busy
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
      render(0)
      return
    }
    if (running || !onScreen || document.hidden) return
    running = true
    previous = performance.now()
    renderer.setAnimationLoop((now) => {
      const dt = clamp((now - previous) / 1000, 0, 0.04)
      previous = now
      if (!render(dt)) stop()
    })
  }

  const corners = [-1, 1].flatMap((x) =>
    [-1, 1].flatMap((z) => [new THREE.Vector3(x * TRAY.x, -0.3, z * TRAY.z), new THREE.Vector3(x * TRAY.x, TRAY.wall, z * TRAY.z), new THREE.Vector3(x * CASE.x, CASE.wall + 0.15, z * CASE.z)]),
  )
  /** Whether the whole lab is in view from this far, at both ends of the turn. */
  const fits = (far: number) =>
    TURN.every((turn) => {
      aim(turn, far)
      return corners.every((corner) => {
        spot.copy(corner).project(camera)
        return Math.abs(spot.x) < 0.95 && Math.abs(spot.y) < 0.93
      })
    })
  const layout = () => {
    size.w = host.clientWidth
    size.h = host.clientHeight
    if (!size.w || !size.h || gone) return
    renderer.setSize(size.w, size.h)
    camera.aspect = size.w / size.h
    camera.updateProjectionMatrix()
    let near = 8
    distance = 100
    for (let i = 0; i < 14; i++) {
      const half = (near + distance) / 2
      if (fits(half)) distance = half
      else near = half
    }
    render(0)
  }

  /** What is under the pointer: a test that found its hole, or Kali. */
  const find = (event: MouseEvent) => {
    const area = canvas.getBoundingClientRect()
    pointer.set(((event.clientX - area.left) / area.width) * 2 - 1, 1 - ((event.clientY - area.top) / area.height) * 2)
    ray.setFromCamera(pointer, camera)
    cells.computeBoundingSphere()
    const id = ray.intersectObject(cells, false)[0]?.instanceId ?? -1
    return { test: id >= TESTS && id < LOOSE && place > 3.9 ? id - TESTS : null, ours: id >= 0 && id < TARGETS && place > 1.95 }
  }
  const point = (index: number | null) => {
    if (index === pointed) return
    pointed = index
    wake()
  }
  const send = (index: number) => {
    if (calm || place < 3.9) return
    tests[index]!.again = 0
    wake()
  }
  const escape = () => {
    if (calm) return
    const one = strays[thrown++ % STRAYS]!
    const chance = (from: number, to: number) => lerp(from, to, Math.random())
    one.live = true
    one.size = 0.5
    one.at.set(KALI.x + chance(-0.8, 0.8), FLOOR + chance(0.8, 1.3), (KALI.deep / 2) * PITCH + CELL)
    one.speed.set(chance(1, 4.4), 4.2, chance(4, 5.5))
    one.spin.set(chance(4, 9), 0, chance(-7, -3))
    one.turn.set(0, 0, 0)
    wake()
  }

  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    const { test, ours } = find(event)
    look.goal = calm ? 0 : pointer.x
    canvas.style.cursor = !calm && (test !== null || ours) ? 'pointer' : ''
    if (test !== pointed) onPoint(test)
    pointed = test
    wake()
  }
  const onLeave = () => {
    look.goal = 0
    pointed = null
    onPoint(null)
    wake()
  }
  const onClick = (event: MouseEvent) => {
    const { test, ours } = find(event)
    if (ours) escape()
    if (test === null) return
    onPoint(test)
    point(test)
    send(test)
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
    for (const label of Object.values(labels)) label.style.transform = ''
    canvas.remove()
    tag.remove()
    filesTag.remove()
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
  canvas.addEventListener('pointermove', onMove)
  canvas.addEventListener('pointerleave', onLeave)
  canvas.addEventListener('click', onClick)
  document.addEventListener('visibilitychange', sync)
  host.append(canvas, filesTag, tag)
  // hides the flat version
  host.dataset.scene = 'on'
  resize.observe(host)
  visibility.observe(host)

  return {
    setCalm: (next) => {
      calm = next
      wake()
    },
    choose: (index) => {
      goal = index
      wake()
    },
    walk: (next) => {
      if (next === led) return
      led = next
      wake()
    },
    point,
    send,
    escape,
    dispose,
  }
}
