import * as THREE from 'three'
import { LION } from '@/components/logo'
import { paint, release, roomLight } from './three-kit'
import type { Scene } from './use-scene'

export type Team = { name: string; people: string[] }
/** One group or event: which team was there, and the colours of its garment. */
export type Meeting = { team: number; colour: string; ink: string }

const { clamp, damp, degToRad } = THREE.MathUtils
const ME = { colour: '#f2b84b', ink: '#17130a' }
const WAITING = { colour: '#f4f2ee', ink: '#33312d' }
const GAP = 1.1 // from one ball to the next
const ROWS = [0, -2.05, -3.75] // the team in front, then those who wait
const MINE = 1.5 // I stand in front of the team
const R = 0.5
const TIME = 1.05 // seconds a ball is on its way
const WAIT = 0.045 // each starts a little after the one before it
const VIEW = 22
const ELEVATION = degToRad(38)
const TAP = 6 // how far a press may wander and still be a tap, in pixels
const HOME = 9 // how strongly a ball that was knocked away is drawn back
const DRAG = 1.9
const BOUNCE = 0.85
/** From here on there is room for the names of the teams. */
const WIDE = 520

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)
const plain = (name: string) => name.replace(' (leader)', '')

/** What is printed on a ball, on both sides of it: a name, or the lion for me. Only its shape counts, not its colour. */
function paintName(name: string | null, font: string) {
  const size = 768
  const texture = paint(size, size, (ctx) => {
    ctx.fillStyle = '#fff'
    if (!name) {
      const lion = 400
      ctx.translate((size - lion) / 2, (size - lion) / 2)
      ctx.scale(lion / 512, lion / 512)
      return ctx.fill(new Path2D(LION), 'evenodd')
    }
    const words = name.split(' ')
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = `600 100px ${font}`
    const widest = Math.max(...words.map((word) => ctx.measureText(word).width))
    const tall = Math.min(words.length > 2 ? 86 : 112, (455 / widest) * 100)
    ctx.font = `600 ${tall}px ${font}`
    words.forEach((word, i) => ctx.fillText(word, size / 2, size / 2 + (i - (words.length - 1) / 2) * tall * 0.98))
  })
  texture.wrapS = THREE.RepeatWrapping
  texture.repeat.x = 2
  return texture
}

export type PeopleScene = Scene & {
  /** Where scrolling has them: 1.5 is halfway from the second event to the third. Null lets them roll by themselves. */
  walk: (place: number | null) => void
}

/**
 * Everyone I have worked with, one ball each. The team of the chosen event rolls to the front in the
 * colour of its garment, and the others wait behind in white. Pressing a ball calls its team. Any of
 * them can be picked up and thrown: it knocks the others about, and everyone rolls home. It draws only while something moves. The page shows the same facts as text. Throws when the browser has no WebGL.
 */
export async function createPeopleScene(host: HTMLElement, teams: Team[], meetings: Meeting[], onPick: (index: number) => void, onLost: () => void): Promise<PeopleScene> {
  const font = getComputedStyle(host).getPropertyValue('--sans') || 'sans-serif'
  // a name is painted once, so the font has to be there first
  await Promise.allSettled([document.fonts.load(`600 20px ${font}`)])

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  const { domElement: canvas } = renderer
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.toneMapping = THREE.NeutralToneMapping
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  canvas.className = 'team-canvas'
  canvas.setAttribute('aria-hidden', 'true')

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(VIEW, 1, 1, 80)
  const environment = roomLight(renderer)
  scene.environment = environment.texture
  // little of the room, as its lamps would shine on the names
  scene.environmentIntensity = 0.18
  const sun = new THREE.DirectionalLight('#fff4e2', 2.4)
  sun.position.set(-4, 8, 3)
  sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
  sun.shadow.normalBias = 0.03
  sun.shadow.radius = 5
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 20 })
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 40).rotateX(-Math.PI / 2).translate(0, 0, -1),
    new THREE.ShadowMaterial({ opacity: 0.28 }),
  )
  floor.receiveShadow = true
  scene.add(sun, new THREE.HemisphereLight('#ffffff', '#b9b4aa', 1.6), floor)

  const tags = document.createElement('div')
  tags.className = 'team-tags'
  tags.setAttribute('aria-hidden', 'true')
  const tag = (text: string) => {
    const element = document.createElement('span')
    element.textContent = text
    tags.append(element)
    return element
  }

  const geometry = new THREE.SphereGeometry(R, 56, 40)
  const makeBall = (name: string | null, team: number, seat: number) => {
    const ink = { value: new THREE.Color(ME.ink) }
    const material = new THREE.MeshPhysicalMaterial({ map: paintName(name && plain(name), font), roughness: 0.55, clearcoat: 0.2, clearcoatRoughness: 0.25 })
    material.onBeforeCompile = (shader) => {
      shader.uniforms.ink = ink
      shader.fragmentShader = `uniform vec3 ink;\n${shader.fragmentShader}`.replace(
        '#include <map_fragment>',
        'diffuseColor.rgb = mix(diffuseColor.rgb, ink, texture2D(map, vMapUv).a);',
      )
    }
    const mesh = new THREE.Mesh(geometry, material)
    mesh.castShadow = mesh.receiveShadow = true
    scene.add(mesh)
    const pair = () => ({ colour: new THREE.Color(ME.colour), ink: new THREE.Color(ME.ink) })
    return {
      name, team, seat, mesh, material, ink,
      from: new THREE.Vector3(), to: new THREE.Vector3(), at: new THREE.Vector3(),
      was: pair(), will: pair(),
      axis: new THREE.Vector3(0, 1, 0),
      turns: 0, bow: 0, lift: 0,
      // where it was knocked to, from where it belongs
      off: new THREE.Vector3(), speed: new THREE.Vector3(), spin: new THREE.Quaternion(),
    }
  }
  type Ball = ReturnType<typeof makeBall>
  const balls = [makeBall(null, -1, 0), ...teams.flatMap(({ people }, team) => people.map((name, seat) => makeBall(name, team, seat)))]
  const meshes = balls.map((ball) => ball.mesh)
  const names = teams.map(({ name }) => ({ element: tag(name), at: new THREE.Vector3() }))
  const nameTag = tag('')
  nameTag.className = 'team-name'

  const size = { w: 0, h: 0 }
  const middle = new THREE.Vector3(0, 0.35, -1.1)
  const look = { x: 0, goal: 0 }
  const pointer = new THREE.Vector2()
  const spot = new THREE.Vector3()
  const ray = new THREE.Raycaster()
  const facing = new THREE.Object3D()
  const roll = new THREE.Quaternion()
  let distance = 10
  let chosen = -1
  let led: number | null = null
  let between = -1 // the event they are coming from then
  let time = 0 // since the last choice
  let pointed: (typeof balls)[number] | null = null
  let calm = false
  let onScreen = false
  let gone = false
  let running = false
  let previous = 0
  const whole = TIME + balls.length * WAIT
  let held: { ball: Ball; id: number; x: number; y: number; grip: THREE.Vector3; moved: boolean } | null = null
  let knocked = false // someone is away from home
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -R)
  const hand = new THREE.Vector3()
  const away = new THREE.Vector3()
  const upright = new THREE.Quaternion()
  let reach = 3 // how far to the side there is room

  const home = ({ off, speed, spin }: Ball) => {
    off.set(0, 0, 0)
    speed.set(0, 0, 0)
    spin.identity()
  }
  /** Balls knock into each other, and roll back to where they belong. */
  const play = (dt: number) => {
    for (const ball of balls) {
      const { off, speed } = ball
      const before = hand.copy(off)
      if (held?.moved && held.ball === ball) {
        away.copy(held.grip).sub(ball.at)
        off.x = damp(off.x, away.x, 22, dt)
        off.z = damp(off.z, away.z, 22, dt)
        speed.copy(off).sub(before).divideScalar(Math.max(dt, 0.001))
      } else {
        speed.addScaledVector(off, -HOME * dt).multiplyScalar(Math.exp(-DRAG * dt))
        off.addScaledVector(speed, dt)
      }
      const [x, z] = [ball.at.x + off.x, ball.at.z + off.z]
      if (Math.abs(x) > reach && x * speed.x > 0) speed.x *= -BOUNCE
      if ((z > MINE + 0.25 && speed.z > 0) || (z < -4.6 && speed.z < 0)) speed.z *= -BOUNCE
      off.x = clamp(x, -reach, reach) - ball.at.x
      off.z = clamp(z, -4.6, MINE + 0.25) - ball.at.z
    }
    for (let i = 0; i < balls.length; i++) {
      for (let j = i + 1; j < balls.length; j++) {
        const [a, b] = [balls[i]!, balls[j]!]
        away.set(b.at.x + b.off.x - a.at.x - a.off.x, 0, b.at.z + b.off.z - a.at.z - a.off.z)
        const near = away.length()
        if (near >= R * 2 || near < 0.001) continue
        away.divideScalar(near)
        // the one in the hand does not give way
        const [first, second] = [held?.moved && held.ball === a ? 0 : 1, held?.moved && held.ball === b ? 0 : 1]
        const push = (R * 2 - near) / (first + second)
        a.off.addScaledVector(away, -push * first)
        b.off.addScaledVector(away, push * second)
        const closing = a.speed.dot(away) - b.speed.dot(away)
        if (closing <= 0) continue
        const hit = (closing * (1 + BOUNCE)) / (first + second)
        a.speed.addScaledVector(away, -hit * first)
        b.speed.addScaledVector(away, hit * second)
      }
    }
    knocked = !!held?.moved
    for (const ball of balls) {
      const fast = ball.speed.length()
      // it rolls the way it goes, and turns its name up again once it slows down
      if (fast > 0.01) ball.spin.premultiply(roll.setFromAxisAngle(away.set(ball.speed.z, 0, -ball.speed.x).normalize(), (fast * dt) / R))
      ball.spin.slerp(upright, 1 - Math.exp(-5 * clamp(1.4 - fast, 0, 1.4) * dt))
      if (fast > 0.02 || ball.off.length() > 0.004 || ball.spin.angleTo(upright) > 0.01) knocked = true
    }
    if (knocked) return
    for (const ball of balls) home(ball)
  }

  const place = (element: HTMLElement, at: THREE.Vector3, shown: number, hang = 'translate(-50%, -100%)') => {
    spot.copy(at).project(camera)
    let x = ((spot.x + 1) / 2) * size.w
    if (element === nameTag) {
      const half = element.offsetWidth / 2 + 8
      x = clamp(x, half, Math.max(half, size.w - half))
    }
    element.style.transform = `translate(${x.toFixed(1)}px, ${(((1 - spot.y) / 2) * size.h).toFixed(1)}px) ${hang}`
    element.style.opacity = shown.toFixed(2)
  }

  /** Returns whether anything is still on its way. */
  const render = (dt: number) => {
    if (!size.w) return false
    if (led === null) time = calm ? whole : time + dt
    look.x = calm ? 0 : damp(look.x, look.goal, 4, dt)
    const side = look.x * 0.16
    camera.position.set(Math.sin(side) * Math.cos(ELEVATION), Math.sin(ELEVATION), Math.cos(side) * Math.cos(ELEVATION)).multiplyScalar(distance).add(middle)
    camera.lookAt(middle)
    camera.updateMatrixWorld()
    // upright on the screen, also for those at the side
    facing.up.set(0, 1, 0).applyQuaternion(camera.quaternion)

    if (knocked || held?.moved) {
      if (calm) {
        balls.forEach(home)
        knocked = false
      } else if (dt) for (let i = 0; i < 3; i++) play(dt / 3)
    }
    let busy = knocked || (led === null && time < whole) || Math.abs(look.x - look.goal) > 0.002
    balls.forEach((ball, i) => {
      const t = clamp((time - i * WAIT) / TIME, 0, 1)
      const p = ease(t)
      ball.at.lerpVectors(ball.from, ball.to, p)
      // whoever leaves goes round the ones who come
      ball.at.x += Math.sin(p * Math.PI) * ball.bow
      const up = ball === pointed ? 0.16 : pointed && ball.team === pointed.team ? 0.06 : 0
      ball.lift = calm ? up : damp(ball.lift, up, 14, dt)
      busy ||= Math.abs(ball.lift - up) > 0.002
      ball.mesh.position.set(ball.at.x + ball.off.x, R + ball.lift, ball.at.z + ball.off.z)
      // the name looks at the visitor, and comes up the right way round after whole turns
      facing.position.copy(ball.mesh.position)
      facing.lookAt(camera.position)
      ball.mesh.quaternion.copy(facing.quaternion).premultiply(roll.setFromAxisAngle(ball.axis, (p - 1) * ball.turns * Math.PI * 2)).premultiply(ball.spin)
      const dye = clamp((p - 0.25) / 0.5, 0, 1)
      ball.material.color.lerpColors(ball.was.colour, ball.will.colour, dye)
      ball.ink.value.lerpColors(ball.was.ink, ball.will.ink, dye)
    })

    const shown = led === null ? clamp((time - TIME * 0.8) / 0.3, 0, 1) : clamp(Math.abs((led % 1) - 0.5) * 8 - 2.6, 0, 1)
    for (const { element, at } of names) place(element, at, size.w >= WIDE && !knocked ? shown : 0, 'translate(0, -50%)')
    if (pointed) place(nameTag, spot.copy(pointed.mesh.position).setY(pointed.mesh.position.y + R * 1.45).clone(), 1)
    else nameTag.style.opacity = '0'
    renderer.render(scene, camera)
    return busy
  }

  const stop = () => {
    running = false
    renderer.setAnimationLoop(null)
  }
  /** Runs until everyone has arrived, then rests. */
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
    size.w = host.clientWidth
    size.h = host.clientHeight
    if (!size.w || !size.h || gone) return
    renderer.setSize(size.w, size.h)
    camera.aspect = size.w / size.h
    const half = Math.tan(degToRad(VIEW / 2))
    distance = Math.max(2.35 / half, (size.w >= WIDE ? 3 : 2.45) / (half * camera.aspect)) + 0.6
    reach = Math.max(2.2, distance * half * camera.aspect - R - 0.1)
    camera.updateProjectionMatrix()
    render(0)
  }

  /** How far back each team is at an event. */
  const depths = ({ team: front }: Meeting) => {
    let row = 0
    return teams.map((_, team) => (team === front ? 0 : ROWS[++row] ?? ROWS.at(-1)! - 1.7 * (row - 2)))
  }
  const seat = ({ team, seat: at }: Ball, depth: number[], target: THREE.Vector3) =>
    team < 0 ? target.set(0, 0, MINE) : target.set((at - (teams[team]!.people.length - 1) / 2) * GAP, 0, depth[team]!)
  const dress = ({ team }: Ball, meeting: Meeting, look: Ball['was']) => {
    const { colour, ink } = team < 0 ? ME : team === meeting.team ? meeting : WAITING
    look.colour.set(colour)
    look.ink.set(ink)
  }
  /** How a ball gets from one place to the other. */
  const route = (ball: Ball, stays: boolean) => {
    const way = spot.copy(ball.to).sub(ball.from)
    const far = way.length()
    // rolling forwards or sideways, or a turn on the spot for those who are here again
    if (far > 0.3) ball.axis.set(way.z, 0, -way.x).normalize()
    else ball.axis.set(0, 1, 0)
    ball.turns = far > 0.3 ? Math.max(1, Math.round(far / (R * Math.PI * 2))) : stays ? 1 : 0
    ball.bow = way.z < -1 ? Math.sign(ball.from.x || 1) * (size.w >= WIDE ? 0.9 : 0.4) : 0
  }
  const write = (meeting: Meeting) => {
    const depth = depths(meeting)
    names.forEach(({ element, at }, team) => {
      at.set(((teams[team]!.people.length - 1) / 2) * GAP + R + 0.16, R, depth[team]!)
      element.dataset.on = String(team === meeting.team)
    })
  }

  const walk = (place: number | null) => {
    if (gone || (place === null && led === null)) return
    if (place === null) {
      const index = chosen
      led = null
      between = chosen = -1
      return choose(index)
    }
    led = clamp(place, 0, meetings.length - 1)
    const step = Math.min(Math.floor(led), meetings.length - 2)
    if (step !== between) {
      between = step
      const [one, two] = [meetings[step]!, meetings[step + 1]!]
      const [from, to] = [depths(one), depths(two)]
      for (const ball of balls) {
        seat(ball, from, ball.from)
        seat(ball, to, ball.to)
        dress(ball, one, ball.was)
        dress(ball, two, ball.will)
        route(ball, ball.team < 0 || ball.team === two.team)
      }
    }
    time = (led - step) * whole
    chosen = Math.round(led)
    write(meetings[chosen]!)
    if (onScreen) render(0)
  }

  const choose = (index: number) => {
    const meeting = meetings[index]
    if (led !== null || index === chosen || !meeting) return
    const opening = chosen < 0
    chosen = index
    time = opening ? whole : 0
    const depth = depths(meeting)
    for (const ball of balls) {
      seat(ball, depth, ball.to)
      ball.from.copy(opening ? ball.to : ball.at)
      ball.was.colour.copy(ball.material.color)
      ball.was.ink.copy(ball.ink.value)
      dress(ball, meeting, ball.will)
      route(ball, ball.team < 0 || ball.team === meeting.team)
    }
    write(meeting)
    if (onScreen && !calm) wake()
    else render(0)
  }

  const find = (event: PointerEvent) => {
    const area = canvas.getBoundingClientRect()
    pointer.set(((event.clientX - area.left) / area.width) * 2 - 1, 1 - ((event.clientY - area.top) / area.height) * 2)
    ray.setFromCamera(pointer, camera)
    const hit = ray.intersectObjects(meshes, false)[0]
    return balls.find((ball) => ball.mesh === hit?.object) ?? null
  }
  /** Where the pointer is on the floor, as high as the middle of a ball. */
  const onFloor = (event: PointerEvent) => {
    const area = canvas.getBoundingClientRect()
    pointer.set(((event.clientX - area.left) / area.width) * 2 - 1, 1 - ((event.clientY - area.top) / area.height) * 2)
    ray.setFromCamera(pointer, camera)
    const spot = ray.ray.intersectPlane(plane, new THREE.Vector3()) ?? new THREE.Vector3()
    return spot.set(clamp(spot.x, -reach, reach), 0, clamp(spot.z, -4.6, MINE + 0.25))
  }
  let thrown = false // the click that ends a throw is none
  const onDown = (event: PointerEvent) => {
    thrown = false
    if (event.button || held) return
    const ball = find(event)
    if (!ball) return
    held = { ball, id: event.pointerId, x: event.clientX, y: event.clientY, grip: onFloor(event), moved: false }
    canvas.setPointerCapture(event.pointerId)
  }
  const onUp = (event: PointerEvent) => {
    if (held?.id !== event.pointerId) return
    thrown = held.moved
    if (held.moved) held.ball.speed.clampLength(0, 14)
    held = null
    canvas.style.cursor = ''
    wake()
  }
  const onMove = (event: PointerEvent) => {
    if (held?.id === event.pointerId) {
      held.moved ||= !calm && Math.hypot(event.clientX - held.x, event.clientY - held.y) > TAP
      if (!held.moved) return
      held.grip.copy(onFloor(event))
      pointed = null
      canvas.style.cursor = 'grabbing'
      return wake()
    }
    if (event.pointerType !== 'mouse') return
    pointed = find(event)
    look.goal = calm ? 0 : pointer.x
    canvas.style.cursor = pointed ? (calm ? 'pointer' : 'grab') : ''
    if (pointed) {
      const { name, team } = pointed
      nameTag.textContent = name ? `${plain(name)}, ${name === plain(name) ? '' : 'leader of '}${teams[team]!.name}` : 'Me'
    }
    wake()
  }
  const onLeave = () => {
    pointed = null
    look.goal = 0
    wake()
  }
  const onClick = (event: MouseEvent) => {
    if (thrown) return
    const ball = find(event as PointerEvent)
    if (!ball) return
    // someone who waits brings their team, someone in front goes on to the next event
    const waits = ball.team >= 0 && ball.team !== meetings[chosen]!.team
    onPick(waits ? meetings.findIndex((meeting) => meeting.team === ball.team) : (chosen + 1) % meetings.length)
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
    tags.remove()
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
  canvas.addEventListener('click', onClick)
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
