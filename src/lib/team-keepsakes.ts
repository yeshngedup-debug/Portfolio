import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import type { Collaboration } from '@/content'
import { gold, lacquer } from './three-kit'

export type KeepsakeKind = NonNullable<Collaboration['art']>
/** Stands on y = 0, about one unit tall. `tick` poses it for a moment in seconds. */
type Keepsake = { group: THREE.Group; tick: (t: number) => void }

const CREAM = '#fff6e2'
const SAFFRON = '#f2b84b'
const CLAY = '#c9502f'
const points = (list: number[][]) => list.map(([x, y]) => new THREE.Vector2(x, y))
const glow = (color: string, strength = 1.4) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: strength })

function add(group: THREE.Group, geometry: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(geometry, material)
  mesh.position.set(x, y, z)
  group.add(mesh)
  return mesh
}

/** A laboratory flask with something bubbling in it, for Mebar Labs. */
function flask(): Keepsake {
  const group = new THREE.Group()
  const glass = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.06, clearcoat: 1, transparent: true, opacity: 0.26, side: THREE.DoubleSide, depthWrite: false })
  const wall = points([[0, 0], [0.38, 0], [0.42, 0.05], [0.4, 0.12], [0.13, 0.62], [0.13, 0.94], [0.17, 0.97], [0.17, 1]])
  add(group, new THREE.LatheGeometry(wall, 48), glass).renderOrder = 2
  add(group, new THREE.LatheGeometry(points([[0, 0.03], [0.36, 0.03], [0.38, 0.1], [0.265, 0.39], [0, 0.39]]), 48), new THREE.MeshPhysicalMaterial({ color: '#d9541e', emissive: '#a8330c', emissiveIntensity: 0.5, roughness: 0.2, clearcoat: 1 }))
  const ball = new THREE.SphereGeometry(0.045, 16, 12)
  const foam = glow('#ffe2a0', 0.7)
  const bubbles = [0, 1, 2, 3].map(() => add(group, ball, foam))
  return {
    group,
    tick: (t) =>
      bubbles.forEach((bubble, i) => {
        const rise = (t * 0.32 + i * 0.27) % 1
        bubble.position.set(Math.sin(i * 2.4 + t) * 0.07, 0.38 + rise * 0.85, Math.cos(i * 1.9 + t) * 0.06)
        bubble.scale.setScalar(Math.sin(rise * Math.PI) * (0.7 + i * 0.16) + 0.001)
      }),
  }
}

/** An open book with a spark over it: the reading app built for AI4Tarayana. */
function book(reflections: THREE.Texture): Keepsake {
  const group = new THREE.Group()
  const cover = new RoundedBoxGeometry(0.5, 0.035, 0.66, 3, 0.015).translate(0.25, 0, 0)
  const pages = new RoundedBoxGeometry(0.46, 0.06, 0.6, 3, 0.02).translate(0.23, 0.045, 0)
  const line = new THREE.BoxGeometry(0.3, 0.006, 0.022)
  const cloth = lacquer(CLAY)
  const paper = new THREE.MeshStandardMaterial({ color: CREAM, roughness: 0.85 })
  const ink = new THREE.MeshStandardMaterial({ color: '#9a7a52', roughness: 0.9 })
  const stand = new THREE.Group()
  stand.position.y = 0.3
  stand.rotation.x = 0.5
  group.add(stand)
  const sides = [1, -1].map((way) => {
    const side = new THREE.Group()
    const half = new THREE.Group()
    // the left half is the right one turned round
    half.rotation.y = way > 0 ? 0 : Math.PI
    add(half, cover, cloth)
    add(half, pages, paper)
    for (let i = 0; i < 4; i++) add(half, line, ink, 0.24, 0.078, -0.18 + i * 0.12)
    side.add(half)
    stand.add(side)
    return { side, way }
  })
  const spark = add(group, new THREE.OctahedronGeometry(0.13).scale(0.75, 1.35, 0.75), gold(reflections), 0, 0.9, 0)
  return {
    group,
    tick: (t) => {
      for (const { side, way } of sides) side.rotation.z = way * (0.3 + Math.sin(t * 1.1) * 0.07)
      spark.rotation.y = t * 1.4
      spark.position.y = 0.88 + Math.sin(t * 1.7) * 0.04
    },
  }
}

/** A rocket on its way up, for the innovation training. */
function rocket(reflections: THREE.Texture): Keepsake {
  const group = new THREE.Group()
  const ship = new THREE.Group()
  group.add(ship)
  const nose = lacquer(CLAY)
  add(ship, new THREE.LatheGeometry(points([[0, 0.2], [0.13, 0.2], [0.19, 0.38], [0.19, 0.6], [0.15, 0.76]]), 40), lacquer(CREAM))
  add(ship, new THREE.LatheGeometry(points([[0.152, 0.755], [0.1, 0.89], [0.04, 0.97], [0, 1]]), 40), nose)
  add(ship, new THREE.TorusGeometry(0.075, 0.02, 12, 32), gold(reflections), 0, 0.56, 0.187)
  add(ship, new THREE.CircleGeometry(0.072, 32), new THREE.MeshPhysicalMaterial({ color: '#244a66', roughness: 0.1, clearcoat: 1 }), 0, 0.56, 0.194)
  const fin = new THREE.ExtrudeGeometry(new THREE.Shape(points([[0.12, 0.46], [0.34, 0.22], [0.34, 0.08], [0.12, 0.24]])), { depth: 0.035, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2 }).translate(0, 0, -0.0175)
  for (let i = 0; i < 3; i++) add(ship, fin, nose).rotation.y = Math.PI / 2 + (i * Math.PI * 2) / 3
  const flame = add(ship, new THREE.ConeGeometry(0.1, 0.3, 24).rotateX(Math.PI).translate(0, -0.15, 0), glow('#ffb14a', 1.8), 0, 0.2, 0)
  return {
    group,
    tick: (t) => {
      ship.position.y = 0.1 + Math.sin(t * 1.6) * 0.05
      ship.rotation.set(0.06, Math.sin(t * 0.7) * 0.5, -0.16 + Math.sin(t * 1.2) * 0.04)
      flame.scale.set(1, 0.85 + Math.sin(t * 23) * 0.12 + Math.sin(t * 9) * 0.12, 1)
    },
  }
}

/** The flag to capture. */
function flag(reflections: THREE.Texture): Keepsake {
  const group = new THREE.Group()
  const metal = gold(reflections)
  add(group, new THREE.CylinderGeometry(0.022, 0.026, 1.06, 16), metal, -0.26, 0.53, 0)
  add(group, new THREE.SphereGeometry(0.05, 20, 14), metal, -0.26, 1.08, 0)
  const cloth = new THREE.PlaneGeometry(0.62, 0.42, 22, 8).translate(0.31, 0, 0)
  add(group, cloth, new THREE.MeshStandardMaterial({ color: SAFFRON, roughness: 0.6, side: THREE.DoubleSide }), -0.25, 0.8, 0)
  const at = cloth.getAttribute('position')
  return {
    group,
    tick: (t) => {
      for (let i = 0; i < at.count; i++) {
        const x = at.getX(i)
        // still at the pole, loose at the far end
        at.setZ(i, Math.sin(x * 10 - t * 4.5 + at.getY(i) * 1.5) * 0.11 * x)
      }
      at.needsUpdate = true
      cloth.computeVertexNormals()
    },
  }
}

/** A small robot that looks around and blinks, for the agent hackathon. */
function robot(reflections: THREE.Texture): Keepsake {
  const group = new THREE.Group()
  const shell = lacquer(CREAM)
  const dark = new THREE.MeshPhysicalMaterial({ color: '#17191c', roughness: 0.15, clearcoat: 1 })
  const metal = gold(reflections)
  add(group, new RoundedBoxGeometry(0.42, 0.34, 0.32, 5, 0.1), shell, 0, 0.23, 0)
  add(group, new THREE.CylinderGeometry(0.06, 0.06, 0.1, 20), metal, 0, 0.43, 0)
  const arm = new THREE.CapsuleGeometry(0.045, 0.16, 6, 14).translate(0, -0.1, 0)
  const arms = [-1, 1].map((way) => ({ way, mesh: add(group, arm, metal, way * 0.26, 0.35, 0) }))
  const head = new THREE.Group()
  head.position.y = 0.67
  group.add(head)
  add(head, new RoundedBoxGeometry(0.6, 0.42, 0.4, 5, 0.13), shell)
  add(head, new RoundedBoxGeometry(0.48, 0.28, 0.06, 5, 0.028), dark, 0, 0, 0.19)
  const eye = new THREE.CapsuleGeometry(0.032, 0.045, 6, 14)
  const light = glow('#8fe3ff', 1.6)
  const eyes = [-0.11, 0.11].map((x) => add(head, eye, light, x, 0.01, 0.215))
  add(head, new THREE.CylinderGeometry(0.012, 0.012, 0.16, 10), metal, 0, 0.28, 0)
  add(head, new THREE.SphereGeometry(0.045, 18, 12), glow(SAFFRON), 0, 0.38, 0)
  return {
    group,
    tick: (t) => {
      head.rotation.set(Math.sin(t * 0.9) * 0.06, Math.sin(t * 0.6) * 0.4, Math.sin(t * 0.8) * 0.05)
      const blink = t % 3.6 < 0.14 ? 0.12 : 1
      for (const mesh of eyes) mesh.scale.y = blink
      // one hand waves now and then
      const wave = THREE.MathUtils.smoothstep(Math.sin(t * 0.5), 0.2, 0.5)
      for (const { way, mesh } of arms) mesh.rotation.z = way * (0.2 + (way > 0 ? wave * (2.3 + Math.sin(t * 9) * 0.25) : 0))
    },
  }
}

const KINDS: Record<KeepsakeKind, (reflections: THREE.Texture) => Keepsake> = { flask, book, rocket, flag, robot }

export const makeKeepsake = (kind: KeepsakeKind, reflections: THREE.Texture) => KINDS[kind](reflections)
