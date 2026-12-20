import * as THREE from 'three'
import { LION } from '@/components/logo'
import { paint, release } from './three-kit'
import type { Scene } from './use-scene'

const { clamp, damp, degToRad, lerp, smootherstep } = THREE.MathUtils

const TILES = 144
/** A computer is 16 tiles by 9 and a phone 9 by 16: the same 144 tiles make both. */
const SHAPES = { wide: { cols: 16, rows: 9 }, tall: { cols: 9, rows: 16 } } as const
const THICK = 0.16 // of a tile
const VIEW = 24
const HIGH = 10 // what the camera sees of the wall, from top to bottom
const ROOM = 0.93 // how much of that the tiles may fill
const SPREAD = 1.6 // how far the first tile is ahead of the last one
const LEAN = -0.13 // it is seen a little from the side
const REACH = 1.5 // how far around the mouse tiles give way, in tiles
const TAP = 6 // pixels a press may wander and still be a tap
const LONGEST = 4096 // pixels; phones do not take taller textures
const INK = '#151515'
const SAFFRON = '#f2b84b'

export type Shot =
  | { shape: keyof typeof SHAPES; src: string }
  /** There is no picture of it, so its name is written, with the place it won among the teams. */
  | { shape: 'wide'; name: string; won?: { place: number; of: number } }

export type WallScene = Scene & {
  /** Which shot is up: 1.5 is halfway from the second to the third. `read` says how far each site is scrolled, from 0 to 1. */
  go: (place: number, read: number[]) => void
}

function write(shot: Extract<Shot, { name: string }>, font: string) {
  return paint(1600, 900, (ctx) => {
    ctx.fillStyle = shot.won ? INK : '#ffffff'
    ctx.fillRect(0, 0, 1600, 900)
    ctx.fillStyle = shot.won ? '#f3f3f3' : INK
    ctx.letterSpacing = '-0.055em'
    ctx.font = `500 100px ${font}`
    ctx.font = `500 ${Math.min(560, (1400 / ctx.measureText(shot.name).width) * 100)}px ${font}`
    const { actualBoundingBoxAscent: up, actualBoundingBoxDescent: down } = ctx.measureText(shot.name)
    ctx.fillText(shot.name, 84, (shot.won ? 330 : 450) + (up - down) / 2)
    if (!shot.won) return
    // one tile for each team, ours in saffron
    for (let i = 0; i < shot.won.of; i++) {
      const [x, y] = [100 + (i % 12) * 100, 600 + Math.floor(i / 12) * 100]
      const ours = i === shot.won.place - 1
      ctx.fillStyle = ours ? SAFFRON : '#3b3b3b'
      ctx.fillRect(x + 5, y + 5, 90, 90)
      if (!ours) continue
      ctx.save()
      ctx.translate(x + 16, y + 16)
      ctx.scale(68 / 512, 68 / 512)
      ctx.fillStyle = INK
      ctx.fill(new Path2D(LION), 'evenodd')
      ctx.restore()
    }
  })
}

async function load(src: string) {
  const image = new Image()
  image.src = src
  await image.decode()
  const tall = Math.min(image.naturalHeight, LONGEST)
  return paint(image.naturalWidth, tall, (ctx) => ctx.drawImage(image, 0, 0))
}

/** One side of every tile. Each shows its own piece of the picture. */
function side(back: boolean) {
  const geometry = new THREE.PlaneGeometry(1, 1)
  if (back) geometry.rotateY(Math.PI)
  geometry.translate(0, 0, (back ? -1 : 1) * (THICK / 2 + 0.002))
  const cell = new THREE.InstancedBufferAttribute(new Float32Array(TILES * 4), 4)
  geometry.setAttribute('cell', cell)
  const scrolled = { value: 0 }
  const material = new THREE.MeshBasicMaterial({ toneMapped: false })
  material.onBeforeCompile = (shader) => {
    shader.uniforms.scrolled = scrolled
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec4 cell;\nuniform float scrolled;\nvarying float vLit;\nvarying vec2 vTile;')
      .replace(
        '#include <uv_vertex>',
        `#include <uv_vertex>
        vMapUv = vec2(cell.x + uv.x * cell.z, cell.y - scrolled + uv.y * cell.w);
        vTile = uv;
        // flat on the wall a picture keeps its own colours
        vLit = mix(0.42, 1.0, min(1.12, dot(normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal), normalize(vec3(-0.35, 0.55, 1.0))) * 1.192));`,
      )
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vLit;\nvarying vec2 vTile;')
      .replace(
        '#include <map_fragment>',
        `#include <map_fragment>
        // a hairline where two tiles meet
        vec2 rim = min(vTile, 1.0 - vTile) / fwidth(vTile);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.35), 0.17 * (1.0 - smoothstep(0.0, 1.0, min(rim.x, rim.y)))) * vLit;`,
      )
  }
  const mesh = new THREE.InstancedMesh(geometry, material, TILES)
  mesh.frustumCulled = false
  return { mesh, material, cell, scrolled }
}

/**
 * A wall of tiles that shows real sites. Going on to the next one turns the tiles over, one after the
 * other, and between a computer and a phone they also move to their new place, as a page does when its
 * window gets narrow. It draws only while something moves. Throws when the browser has no WebGL.
 */
export async function createWallScene(host: HTMLElement, shots: Shot[], onPress: () => void, onLost: () => void): Promise<WallScene> {
  const font = getComputedStyle(host).getPropertyValue('--sans') || 'sans-serif'
  await document.fonts.load(`500 20px ${font}`).catch(() => [])
  const pictures = await Promise.all(shots.map((shot) => ('src' in shot ? load(shot.src) : write(shot, font))))

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  const { domElement: canvas } = renderer
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.VSMShadowMap
  canvas.className = 'wall-canvas'
  canvas.setAttribute('aria-hidden', 'true')

  const scene = new THREE.Scene()
  const distance = HIGH / 2 / Math.tan(degToRad(VIEW / 2))
  const camera = new THREE.PerspectiveCamera(VIEW, 1, 1, 60)
  camera.position.z = distance
  const sun = new THREE.DirectionalLight('#ffffff', 2)
  sun.position.set(-5, 9, 16)
  sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
  sun.shadow.radius = 9
  sun.shadow.blurSamples = 14
  sun.shadow.bias = -0.006
  Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 12, bottom: -12, near: 1, far: 40 })
  const behind = new THREE.Mesh(new THREE.PlaneGeometry(40, 24), new THREE.ShadowMaterial({ opacity: 0.17 }))
  behind.position.z = -1.1
  behind.receiveShadow = true
  scene.add(sun, behind)

  const wall = new THREE.Group()
  scene.add(wall)
  const front = side(false)
  const back = side(true)
  const bodies = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, THICK), new THREE.MeshBasicMaterial({ toneMapped: false }), TILES)
  bodies.frustumCulled = false
  bodies.castShadow = true
  front.mesh.instanceMatrix = back.mesh.instanceMatrix = bodies.instanceMatrix
  wall.add(bodies, front.mesh, back.mesh)
  const edge = new THREE.Color()
  const [plain, saffron] = [new THREE.Color('#8c8c8c'), new THREE.Color(SAFFRON)]
  for (let i = 0; i < TILES; i++) bodies.setColorAt(i, plain)

  /** Which piece of the picture each tile has. */
  const cut = (face: ReturnType<typeof side>, index: number) => {
    const { cols, rows } = SHAPES[shots[index]!.shape]
    const image = pictures[index]!.image as HTMLCanvasElement
    const screen = Math.min(1, (image.width * rows) / cols / image.height) // of the whole picture
    for (let i = 0; i < TILES; i++) face.cell.setXYZW(i, (i % cols) / cols, 1 - ((Math.floor(i / cols) + 1) / rows) * screen, 1 / cols, screen / rows)
    face.cell.needsUpdate = true
    face.material.map = pictures[index]!
    return 1 - screen // how far there is to scroll
  }
  const far = [0, 0]
  let up = -1 // the shot on the front

  const size = { w: 0, h: 0 }
  const tile = { wide: 1, tall: 1 }
  const look = { x: 0, y: 0, on: 0, goalX: 0, goalY: 0, goalOn: 0 }
  const last = shots.length - 1
  let place = 0
  let goal = 0
  let read: number[] = []
  let press: { x: number; y: number } | null = null
  let calm = false
  let onScreen = false
  let gone = false
  let running = false
  let previous = 0

  const turn = new THREE.Quaternion()
  const angles = new THREE.Euler()
  const at = new THREE.Vector3()
  const scale = new THREE.Vector3()
  const matrix = new THREE.Matrix4()
  const spot = (i: number, shape: keyof typeof SHAPES) => {
    const { cols, rows } = SHAPES[shape]
    return [((i % cols) - (cols - 1) / 2) * tile[shape], ((rows - 1) / 2 - Math.floor(i / cols)) * tile[shape]] as const
  }

  /** Returns whether anything is still on its way. */
  const render = (dt: number) => {
    if (!size.w) return false
    const soft = (from: number, to: number, speed: number) => (calm || Math.abs(to - from) < 0.0006 ? to : damp(from, to, speed, dt))
    place = soft(place, goal, 14)
    look.x = soft(look.x, calm ? 0 : look.goalX, 6)
    look.y = soft(look.y, calm ? 0 : look.goalY, 6)
    look.on = soft(look.on, calm ? 0 : look.goalOn, 7)

    const shot = clamp(Math.floor(place), 0, last - 1)
    const t = place - shot
    if (shot !== up) {
      up = shot
      far[0] = cut(front, shot)
      far[1] = cut(back, shot + 1)
    }
    front.scrolled.value = far[0]! * (read[shot] ?? 0)
    back.scrolled.value = far[1]! * (read[shot + 1] ?? 0)

    const [from, to] = [shots[shot]!.shape, shots[shot + 1]!.shape]
    const moves = from !== to
    const mouse = { x: (look.x * HIGH * camera.aspect) / 2, y: (-look.y * HIGH) / 2 }
    for (let i = 0; i < TILES; i++) {
      const { cols, rows } = SHAPES[from]
      const order = ((i % cols) / cols) * 0.6 + (Math.floor(i / cols) / rows) * 0.4
      const p = smootherstep(t * (1 + SPREAD) - order * SPREAD, 0, 1)
      const [ax, ay] = spot(i, from)
      const [bx, by] = spot(i, to)
      const side = lerp(tile[from], tile[to], p)
      const lift = Math.sin(p * Math.PI)
      const [x, y] = [lerp(ax, bx, p), lerp(ay, by, p)]
      // tiles near the mouse give way and lean towards it
      const [dx, dy] = [(x - mouse.x) / side, (y - mouse.y) / side]
      const near = look.on * Math.exp(-(dx * dx + dy * dy) / (2 * REACH * REACH))
      at.set(x, y, lift * (moves ? 1.7 : 0.8) * side - near * 0.5 * side)
      turn.setFromEuler(angles.set(near * clamp(dy, -2, 2) * 0.2, p * Math.PI - near * clamp(dx, -2, 2) * 0.2, 0))
      scale.setScalar(side * (1 - lift * 0.1))
      bodies.setMatrixAt(i, matrix.compose(at, turn, scale))
      bodies.setColorAt(i, edge.lerpColors(plain, saffron, Math.min(1, lift * 3)))
    }
    bodies.instanceMatrix.needsUpdate = true
    bodies.instanceColor!.needsUpdate = true
    wall.rotation.set(look.y * 0.05, LEAN + look.x * 0.1, 0)
    renderer.render(scene, camera)
    return place !== goal || look.x !== look.goalX || look.y !== look.goalY || look.on !== look.goalOn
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
    renderer.setAnimationLoop((time) => {
      const dt = clamp((time - previous) / 1000, 0, 0.05)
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
    camera.updateProjectionMatrix()
    for (const shape of ['wide', 'tall'] as const) {
      const { cols, rows } = SHAPES[shape]
      tile[shape] = Math.min((HIGH * ROOM * camera.aspect) / cols, (HIGH * ROOM) / rows)
    }
    render(0)
  }

  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    const area = canvas.getBoundingClientRect()
    look.goalX = ((event.clientX - area.left) / area.width) * 2 - 1
    look.goalY = ((event.clientY - area.top) / area.height) * 2 - 1
    look.goalOn = 1
    wake()
  }
  const onLeave = () => {
    look.goalX = look.goalY = look.goalOn = 0
    wake()
  }
  const onDown = (event: PointerEvent) => {
    press = event.button ? null : { x: event.clientX, y: event.clientY }
  }
  const onUp = (event: PointerEvent) => {
    if (press && Math.hypot(event.clientX - press.x, event.clientY - press.y) < TAP) onPress()
    press = null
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
    pictures.forEach((picture) => picture.dispose())
    release(renderer, scene)
  }
  function lost() {
    dispose()
    onLost()
  }

  // the graphics card gets everything ready before anything is shown
  far[0] = cut(front, 0)
  far[1] = cut(back, 1)
  pictures.forEach((picture) => renderer.initTexture(picture))
  await renderer.compileAsync(scene, camera)

  canvas.addEventListener('webglcontextlost', lost)
  canvas.addEventListener('pointermove', onMove)
  canvas.addEventListener('pointerleave', onLeave)
  canvas.addEventListener('pointerdown', onDown)
  canvas.addEventListener('pointerup', onUp)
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
    go: (next, nextRead) => {
      goal = clamp(next, 0, last)
      read = nextRead
      wake()
    },
    dispose,
  }
}
