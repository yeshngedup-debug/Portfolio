import * as THREE from 'three'
import { lionGeometry } from './book-ornaments'
import { makeKeepsake, type KeepsakeKind } from './team-keepsakes'
import { gold, lacquer, paint, release, roomLight } from './three-kit'
import type { Scene } from './use-scene'

export type Stage = { name: string; people: string[]; colour: string; art: KeepsakeKind }

const { damp, clamp, smoothstep } = THREE.MathUtils
const FULL = Math.PI * 2
const DEPTH = 1.95 // from the lion to the stage in front of it
const DISC = 0.62
const AROUND = 0.5 // where the people stand on a stage
const VIEW = 30
const TAP = 6 // how far a press may wander and still be a tap
/** From here on there is room for every name. */
const WIDE = 520

/** A round glow, strongest in the middle. */
const paintGlow = (stops: [number, string][]) =>
  paint(256, 256, (ctx) => {
    const fade = ctx.createRadialGradient(128, 128, 0, 128, 128, 128)
    for (const [at, colour] of stops) fade.addColorStop(at, colour)
    ctx.fillStyle = fade
    ctx.fillRect(0, 0, 256, 256)
  })

/** A little past the end, then back: how the stages pop up. */
const spring = (value: number) => 1 + 2.4 * (value - 1) ** 3 + 1.4 * (value - 1) ** 2

/**
 * A turntable in `host`: the lion in the middle and a stage for each group or event around it, with
 * its people standing on it. It can be dragged, and a stage picked by pressing it. The page shows
 * the same facts as text. Throws when the browser has no WebGL.
 */
export async function createTeamScene(host: HTMLElement, stages: Stage[], onPick: (index: number) => void, onLost: () => void): Promise<Scene> {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  const { domElement: canvas } = renderer
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.toneMapping = THREE.NeutralToneMapping
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  canvas.className = 'team-canvas'
  canvas.setAttribute('aria-hidden', 'true')

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(VIEW, 1, 0.1, 60)
  const environment = roomLight(renderer)
  scene.environment = environment.texture
  scene.environmentIntensity = 0.45
  const sun = new THREE.DirectionalLight('#fff1dc', 1.9)
  sun.position.set(-3, 7, 4)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.normalBias = 0.02
  sun.shadow.radius = 4
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 16 })
  const rim = new THREE.DirectionalLight('#ffc27a', 1.5)
  rim.position.set(3, 3, -6)
  // follows the chosen stage
  const lamp = new THREE.PointLight('#ffd08a', 2.6, 4)
  scene.add(sun, rim, lamp)

  const metal = gold(environment.texture)
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(1, 96).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: '#29292b', roughness: 0.8, transparent: true, alphaMap: paintGlow([[0, '#fff'], [0.6, '#ddd'], [1, '#000']]), depthWrite: false }),
  )
  floor.receiveShadow = true
  floor.renderOrder = -2
  const track = new THREE.Mesh(new THREE.TorusGeometry(1, 0.006, 8, 160).rotateX(Math.PI / 2), metal)
  scene.add(floor, track)

  // the lion on its pedestal, framed like a medal
  const middle = new THREE.Group()
  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.54, 0.22, 64), lacquer('#1b1b1d'))
  pedestal.position.y = 0.11
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.465, 0.014, 10, 80).rotateX(Math.PI / 2), metal)
  band.position.y = 0.22
  const medal = new THREE.Group()
  medal.position.y = 0.98
  medal.rotation.order = 'YXZ'
  const lion = new THREE.Mesh(lionGeometry().scale(1.08, 1.08, 2.2), metal)
  const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.73, 0.018, 12, 120), metal)
  const bead = new THREE.Mesh(new THREE.SphereGeometry(0.045, 20, 14), metal)
  medal.add(lion, hoop, bead)
  middle.add(pedestal, band, medal)

  const discGeometry = new THREE.CylinderGeometry(DISC, DISC + 0.04, 0.12, 64).translate(0, 0.06, 0)
  const edgeGeometry = new THREE.TorusGeometry(DISC, 0.012, 10, 80).rotateX(Math.PI / 2)
  const person = new THREE.LatheGeometry(
    // a chess pawn: foot, body, neck and head
    [[0, 0], [0.085, 0], [0.085, 0.025], [0.05, 0.06], [0.034, 0.16], [0.052, 0.175], [0.034, 0.19], [0.06, 0.225], [0.066, 0.262], [0.05, 0.302], [0, 0.322]].map(([x, y]) => new THREE.Vector2(x, y)),
    28,
  )
  const reach = new THREE.CylinderGeometry(DISC + 0.1, DISC + 0.1, 1.15, 12).translate(0, 0.57, 0)
  const unseen = new THREE.MeshBasicMaterial()
  const pool = new THREE.PlaneGeometry(2.7, 2.7).rotateX(-Math.PI / 2)
  const poolMap = paintGlow([[0, 'rgb(255 255 255 / 0.75)'], [0.45, 'rgb(255 255 255 / 0.3)'], [1, 'rgb(255 255 255 / 0)']])
  const spoke = new THREE.BoxGeometry(0.014, 0.008, 1).translate(0, 0, 0.5)
  const ivory = lacquer('#efe6d3')

  const tags = document.createElement('div')
  tags.className = 'team-tags'
  tags.setAttribute('aria-hidden', 'true')
  const tag = (text: string) => {
    const span = document.createElement('span')
    span.textContent = text
    tags.append(span)
    return span
  }

  const items = stages.map((stage, i) => {
    const group = new THREE.Group()
    const disc = new THREE.Mesh(discGeometry, lacquer(stage.colour))
    const edge = new THREE.Mesh(edgeGeometry, metal)
    edge.position.y = 0.12
    const keepsake = makeKeepsake(stage.art, environment.texture)
    keepsake.group.position.y = 0.14
    keepsake.group.scale.setScalar(0.74)
    const ring = new THREE.Group()
    ring.position.y = 0.12
    const people = stage.people.map((name, j) => {
      const angle = (j / stage.people.length) * FULL + Math.PI / 4
      // whoever leads is the gold one
      const mesh = new THREE.Mesh(person, name.includes('(leader)') ? metal : ivory)
      mesh.position.set(Math.sin(angle) * AROUND, 0, Math.cos(angle) * AROUND)
      mesh.userData = { stage: i, name }
      ring.add(mesh)
      return mesh
    })
    group.add(disc, edge, keepsake.group, ring)
    const light = new THREE.Mesh(pool, new THREE.MeshBasicMaterial({ color: '#f2b84b', map: poolMap, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }))
    light.position.y = 0.01
    light.renderOrder = -1
    const line = new THREE.Mesh(spoke, new THREE.MeshBasicMaterial({ color: '#8d8d8d', transparent: true }))
    const target = new THREE.Mesh(reach, unseen)
    target.visible = false
    target.userData = { stage: i }
    group.add(target)
    scene.add(group, light, line)
    return { stage, group, keepsake, ring, people, light, line, target, tag: tag(stage.name), born: 0, near: 0, hover: 0 }
  })

  const packet = new THREE.SphereGeometry(0.035, 16, 12)
  const packetLight = new THREE.MeshBasicMaterial({ color: '#ffd68a' })
  const packets = [0, 1, 2, 3].map(() => new THREE.Mesh(packet, packetLight))
  const dust = new THREE.Points(
    new THREE.BufferGeometry().setAttribute(
      'position',
      new THREE.Float32BufferAttribute(
        Array.from({ length: 110 }, (_, i) => {
          // the golden angle spreads them evenly without looking like a grid
          const angle = i * 2.39996
          const radius = 1 + Math.sqrt(i / 110) * 4
          return [Math.sin(angle) * radius, 0.3 + ((i * 0.618) % 1) * 2.4, Math.cos(angle) * radius * 0.7]
        }).flat(),
        3,
      ),
    ),
    new THREE.PointsMaterial({ color: '#ffdca0', size: 0.022, transparent: true, opacity: 0.5, depthWrite: false }),
  )
  scene.add(middle, dust, ...packets)
  scene.traverse((object) => {
    if (!(object instanceof THREE.Mesh) || object.material instanceof THREE.MeshBasicMaterial || object === floor) return
    object.castShadow = !object.material.transparent
    object.receiveShadow = true
  })
  const nameTag = tag('')
  nameTag.className = 'team-name'

  const slot = FULL / Math.max(items.length, 3)
  const size = { w: 0, h: 0, across: DEPTH }
  const view = { height: 0, back: 0, centre: 0 }
  const pointer = new THREE.Vector2()
  const look = { x: 0, y: 0 }
  const spot = new THREE.Vector3()
  const ray = new THREE.Raycaster()
  const targets = items.map((item) => item.target)
  const figures = items.flatMap((item) => item.people)
  let chosen = 0
  let turn = -0.9 // it swings into place as it arrives
  let spin = 0
  let time = 1
  let inside = false
  let pointed: THREE.Object3D | null = null
  let drag: { id: number; x: number; from: number; moved: boolean; speed: number; at: number } | null = null
  let calm = false
  let onScreen = false
  let gone = false
  let previous = 0

  const aim = (event: PointerEvent) => {
    const area = canvas.getBoundingClientRect()
    pointer.set(((event.clientX - area.left) / area.width) * 2 - 1, 1 - ((event.clientY - area.top) / area.height) * 2)
  }
  /** The person under the pointer, or else the stage. */
  const find = () => {
    ray.setFromCamera(pointer, camera)
    return (ray.intersectObjects(figures, false)[0] ?? ray.intersectObjects(targets, false)[0])?.object ?? null
  }
  const place = (element: HTMLElement, at: THREE.Vector3, shown: number) => {
    at.project(camera)
    const half = element.offsetWidth / 2 + 8
    const x = clamp(((at.x + 1) / 2) * size.w, half, Math.max(half, size.w - half))
    const y = clamp(((1 - at.y) / 2) * size.h, 14, size.h - 14)
    element.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%)`
    element.style.opacity = shown.toFixed(2)
  }

  const render = (dt: number) => {
    if (!size.w) return
    const ease = (from: number, to: number, speed: number) => (calm ? to : damp(from, to, speed, dt))
    const t = (time += dt)

    if (!drag) {
      // the shorter way round
      const goal = -chosen * slot
      turn = ease(turn, goal + Math.round((turn - goal) / FULL) * FULL, 4.2)
    }
    spin = ease(spin, 0, 2.6)
    const follow = inside && !calm
    look.x = ease(look.x, follow ? pointer.x : 0, 3)
    look.y = ease(look.y, follow ? pointer.y : 0, 3)
    camera.position.set(look.x * 0.7, view.height - look.y * 0.35, view.back + view.centre)
    camera.lookAt(0, 0.42, view.centre)
    camera.updateMatrixWorld()

    if (inside && !drag) pointed = find()
    canvas.style.cursor = drag?.moved ? 'grabbing' : pointed ? 'pointer' : 'grab'

    medal.rotation.y = (calm ? -0.3 : Math.sin(t * 0.5) * 0.3) + look.x * 0.5 + spin
    bead.position.set(Math.sin(t * 0.6) * 0.73, Math.cos(t * 0.6) * 0.73, 0)
    dust.rotation.y = t * 0.025

    items.forEach((item, i) => {
      const { group, light, line } = item
      const on = i === chosen
      item.born = calm ? 1 : Math.min(1, item.born + dt / 1.5)
      const arrival = clamp(item.born * 1.6 - i * 0.12, 0, 1)
      item.near = ease(item.near, on ? 1 : 0, 5)
      item.hover = ease(item.hover, pointed?.userData.stage === i && !drag?.moved ? 1 : 0, 9)
      const angle = turn + i * slot
      const x = Math.sin(angle) * size.across
      const z = Math.cos(angle) * DEPTH
      group.position.set(x, item.hover * 0.07 - (1 - arrival) * 0.5, z)
      group.scale.setScalar(Math.max(spring(arrival) * (0.84 + item.near * 0.28), 0.001))
      item.ring.rotation.y = t * 0.16 + i
      for (const [j, figure] of item.people.entries()) figure.position.y = Math.max(0, Math.sin(t * 2.4 + j * 1.7)) ** 6 * 0.06 * item.near
      item.keepsake.group.rotation.y = -x * 0.12
      item.keepsake.tick(t + i * 1.3)
      light.position.set(x, 0.01, z)
      light.material.opacity = arrival * (item.near * 0.8 + item.hover * 0.2)
      const length = Math.hypot(x, z)
      line.rotation.y = Math.atan2(x, z)
      line.scale.z = length * arrival
      line.position.y = 0.012
      line.material.color.set('#6f6f6f').lerp(lamp.color, item.near)
      line.material.opacity = 0.35 + item.near * 0.65

      // names sit below the stages in front and above the ones behind
      const back = smoothstep(-z, -0.4, 0.9)
      spot.set(x, 0.12 + back * 1.2 - (1 - back) * 0.42, z + (1 - back) * DISC)
      place(item.tag, spot, arrival * (on || size.w >= WIDE ? 0.72 + item.near * 0.28 : 0))
      item.tag.dataset.on = String(on)
      if (on) lamp.position.set(x * 1.1, 1.5, z + 0.7)
    })

    const centre = items[chosen]?.group.position
    packets.forEach((mesh, i) => {
      mesh.visible = !!centre && !calm
      if (!centre) return
      // half of them go out, half come back
      const along = (t * 0.34 + i / 4) % 1
      const p = 0.24 + (i % 2 ? 1 - along : along) * 0.46
      mesh.position.set(centre.x * p, 0.05 + Math.sin(along * Math.PI) * 0.16, centre.z * p)
      mesh.scale.setScalar(Math.sin(along * Math.PI) + 0.001)
    })

    const name = pointed?.userData.name as string | undefined
    if (name && pointed && !drag?.moved) {
      nameTag.textContent = name
      pointed.getWorldPosition(spot)
      spot.y += 0.52
      place(nameTag, spot, 1)
    } else nameTag.style.opacity = '0'

    renderer.render(scene, camera)
  }
  const still = () => {
    if (calm && !gone) render(0)
  }
  const sync = () => {
    previous = performance.now()
    const run = !gone && !calm && onScreen && !document.hidden
    renderer.setAnimationLoop(
      run
        ? (now) => {
            const dt = clamp((now - previous) / 1000, 0, 0.1)
            previous = now
            render(dt)
          }
        : null,
    )
    still()
  }

  const layout = () => {
    size.w = host.clientWidth
    size.h = host.clientHeight
    if (!size.w || !size.h || gone) return
    renderer.setSize(size.w, size.h)
    const aspect = size.w / size.h
    // a wide box spreads the stages, a narrow one moves the camera back
    size.across = DEPTH * clamp(aspect / 0.95, 1, 1.75)
    floor.scale.set(size.across + 1.5, 1, DEPTH + 1.5)
    track.scale.set(size.across, 1, DEPTH)
    const half = Math.tan(THREE.MathUtils.degToRad(VIEW / 2))
    const distance = Math.max(2.3 / half, (size.across + 0.95) / (half * aspect))
    // a tall box is seen from higher up, which fills it better
    const above = THREE.MathUtils.degToRad(THREE.MathUtils.mapLinear(clamp(aspect, 0.85, 1.5), 0.85, 1.5, 42, 25))
    Object.assign(view, { height: distance * Math.sin(above) + 0.42, back: distance * Math.cos(above), centre: above * 0.5 })
    // the lion and the keepsakes lean back to meet the eye
    medal.rotation.x = -above * 0.75
    for (const { keepsake } of items) keepsake.group.rotation.x = -above * 0.25
    camera.aspect = aspect
    camera.updateProjectionMatrix()
    render(0)
  }

  const choose = (index: number) => {
    if (index === chosen || !items[index]) return
    chosen = index
    if (!calm) spin -= FULL
    still()
  }
  const onDown = (event: PointerEvent) => {
    if (event.button || drag) return
    aim(event)
    drag = { id: event.pointerId, x: event.clientX, from: turn, moved: false, speed: 0, at: event.clientX }
    canvas.setPointerCapture(event.pointerId)
  }
  const onMove = (event: PointerEvent) => {
    aim(event)
    inside = event.pointerType === 'mouse'
    if (drag?.id === event.pointerId) {
      drag.moved ||= Math.abs(event.clientX - drag.x) > TAP
      drag.speed = drag.speed * 0.6 + (event.clientX - drag.at) * 0.4
      drag.at = event.clientX
      if (drag.moved) turn = drag.from + ((event.clientX - drag.x) / size.w) * 3.4
    }
    still()
  }
  const onUp = (event: PointerEvent) => {
    if (drag?.id !== event.pointerId) return
    const { moved, speed } = drag
    drag = null
    if (event.type === 'pointercancel') return still()
    let index: number | undefined
    if (moved) {
      // a flick carries on to the next stage
      const step = Math.round(-(turn + clamp(speed * 0.04, -0.6, 0.6)) / slot)
      index = THREE.MathUtils.euclideanModulo(step, Math.round(FULL / slot))
    } else {
      aim(event)
      pointed = find()
      index = pointed?.userData.stage as number | undefined
    }
    if (index !== undefined && items[index]) {
      choose(index)
      onPick(index)
    }
    still()
  }
  const onLeave = () => {
    inside = false
    pointed = null
    still()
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
    document.removeEventListener('visibilitychange', sync)
    canvas.removeEventListener('webglcontextlost', lost)
    delete host.dataset.scene
    canvas.remove()
    tags.remove()
    environment.dispose()
    release(renderer, scene)
  }
  function lost() {
    dispose()
    onLost()
  }

  canvas.addEventListener('webglcontextlost', lost)
  canvas.addEventListener('pointerdown', onDown)
  canvas.addEventListener('pointermove', onMove)
  canvas.addEventListener('pointerup', onUp)
  canvas.addEventListener('pointercancel', onUp)
  canvas.addEventListener('pointerleave', onLeave)
  document.addEventListener('visibilitychange', sync)
  host.append(canvas, tags)
  // hides the flat drawing
  host.dataset.scene = 'on'
  resize.observe(host)
  visibility.observe(host)

  return {
    setCalm: (next) => {
      calm = next
      sync()
    },
    choose,
    dispose,
  }
}
