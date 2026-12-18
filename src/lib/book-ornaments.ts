import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js'
import { LION } from '@/components/logo'
import type { Book } from '@/content'

/** What stands on a cover: one for each kind of book, a seal for certificates and a cup for competitions. */
export type OrnamentKind = Book['art'] | 'seal' | 'cup'
/** `tick` poses it for a moment in seconds. Sizes are in book widths, with the cover at z = 0. */
export type Ornament = { group: THREE.Group; tick: (t: number) => void }
type Look = { ink: string; spine: string; reflections: THREE.Texture }

const CREAM = '#fff6e2'
const lacquer = (color: string) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.36, clearcoat: 0.7, clearcoatRoughness: 0.18 })
/** Metal shows little but reflections, so it gets brighter ones than the covers do. */
const gold = ({ reflections }: Look) => new THREE.MeshStandardMaterial({ color: '#ffc65c', metalness: 1, roughness: 0.24, envMap: reflections, envMapIntensity: 2.1 })

function rod(from: THREE.Vector3, to: THREE.Vector3, radius: number, material: THREE.Material) {
  const along = to.clone().sub(from)
  const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(radius, along.length(), 6, 16), material)
  mesh.position.copy(from).addScaledVector(along, 0.5)
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), along.normalize())
  return mesh
}

const bump = (value: number) => Math.max(0, Math.sin(value)) ** 3

/** Services joined by rods, with a request travelling down each side. */
function network(look: Look): Ornament {
  const group = new THREE.Group()
  const at = [[0, 0.32], [0, 0.09], [-0.25, -0.12], [0.25, -0.12], [-0.25, -0.35], [0.25, -0.35]].map(([x, y]) => new THREE.Vector3(x, y, 0.09))
  const wire = lacquer(look.ink)
  for (const [a, b] of [[0, 1], [1, 2], [1, 3], [2, 3], [2, 4], [3, 5]] as const) group.add(rod(at[a]!, at[b]!, 0.013, wire))
  const ball = new THREE.SphereGeometry(0.066, 32, 20)
  const node = lacquer(look.spine)
  for (const position of at) {
    const mesh = new THREE.Mesh(ball, node)
    mesh.position.copy(position)
    group.add(mesh)
  }
  const packet = new THREE.SphereGeometry(0.03, 20, 14)
  const light = new THREE.MeshStandardMaterial({ color: CREAM, emissive: CREAM, emissiveIntensity: 0.5 })
  const packets = [[0, 1, 2, 4], [0, 1, 3, 5]].map((path) => {
    const mesh = new THREE.Mesh(packet, light)
    group.add(mesh)
    return { mesh, curve: new THREE.CatmullRomCurve3(path.map((i) => at[i]!.clone().setZ(0.155)), false, 'catmullrom', 0.1) }
  })
  return { group, tick: (t) => packets.forEach(({ mesh, curve }, i) => curve.getPointAt((t * 0.28 + i * 0.5 + 0.2) % 1, mesh.position)) }
}

/** A database drum in three slices that breathe apart. */
function cylinders(look: Look): Ornament {
  const group = new THREE.Group()
  const drum = new THREE.CylinderGeometry(0.25, 0.25, 0.14, 56)
  const band = new THREE.TorusGeometry(0.25, 0.011, 10, 64)
  const body = lacquer(look.ink)
  const metal = gold(look)
  const slices = [0.2, 0, -0.2].map((y) => {
    const slice = new THREE.Group()
    const ring = new THREE.Mesh(band, metal)
    ring.rotation.x = Math.PI / 2
    slice.add(new THREE.Mesh(drum, body), ring)
    slice.position.y = y
    group.add(slice)
    return { slice, y }
  })
  group.position.set(-0.05, 0, 0.24)
  group.rotation.x = 0.34
  return {
    group,
    tick: (t) =>
      slices.forEach(({ slice, y }, i) => {
        slice.position.y = y * (1.04 + 0.1 * Math.sin(t * 1.1)) - 0.02
        slice.rotation.y = t * 0.3 * (i % 2 ? -1 : 1)
      }),
  }
}

/** Animation frames in a stack, where the ball jumps from one to the next. */
function frames(look: Look): Ornament {
  const group = new THREE.Group()
  const sheet = new RoundedBoxGeometry(0.44, 0.3, 0.026, 4, 0.012)
  const ball = new THREE.SphereGeometry(0.046, 28, 18)
  const paper = [lacquer(CREAM), lacquer(look.spine)]
  const paint = lacquer(look.ink)
  const cells = [0, 1, 2, 3].map((i) => {
    const cell = new THREE.Group()
    const mark = new THREE.Mesh(ball, paint)
    mark.position.set(-0.12 + i * 0.08, [-0.08, 0.05, 0.05, -0.08][i]!, 0.03)
    cell.add(new THREE.Mesh(sheet, paper[i % 2]), mark)
    cell.position.set(-0.15 + i * 0.1, 0.22 - i * 0.145, 0.03 + i * 0.055)
    group.add(cell)
    return { cell, mark, z: cell.position.z }
  })
  return {
    group,
    tick: (t) =>
      cells.forEach(({ cell, mark, z }, i) => {
        const turn = bump(t * 1.6 - i * 0.8)
        cell.position.z = z + turn * 0.05
        mark.scale.setScalar(1 + turn * 0.35)
      }),
  }
}

/** Code brackets around a slash. */
function brackets(look: Look): Ornament {
  const group = new THREE.Group()
  const ink = lacquer(look.ink)
  const side = (way: number) => {
    const half = new THREE.Group()
    const tip = new THREE.Vector3(way * 0.34, 0, 0)
    for (const y of [0.22, -0.22]) half.add(rod(tip, new THREE.Vector3(way * 0.16, y, 0), 0.036, ink))
    group.add(half)
    return half
  }
  const halves = [side(-1), side(1)]
  const slash = rod(new THREE.Vector3(-0.06, -0.28, 0), new THREE.Vector3(0.06, 0.28, 0), 0.036, lacquer(look.spine))
  const lean = slash.rotation.z
  group.add(slash)
  group.position.z = 0.1
  return {
    group,
    tick: (t) => {
      halves.forEach((half, i) => half.position.set((i ? 1 : -1) * 0.018 * Math.sin(t * 1.4), 0, 0))
      slash.rotation.z = lean + Math.sin(t * 0.9) * 0.14
      slash.position.z = 0.04 + Math.sin(t * 1.4) * 0.02
    },
  }
}

/** Table cells, with a query running across the rows. */
function table(look: Look): Ornament {
  const group = new THREE.Group()
  const cells = new THREE.InstancedMesh(new RoundedBoxGeometry(0.21, 0.135, 0.05, 4, 0.02), lacquer('#ffffff'), 12)
  const picked = [4, 8, 9]
  for (let i = 0; i < 12; i++) cells.setColorAt(i, new THREE.Color(i < 3 ? '#f0c24f' : picked.includes(i) ? look.spine : look.ink))
  cells.frustumCulled = false
  group.add(cells)
  const spot = new THREE.Matrix4()
  return {
    group,
    tick: (t) => {
      for (let i = 0; i < 12; i++) {
        const column = i % 3
        const row = Math.floor(i / 3)
        cells.setMatrixAt(i, spot.makeTranslation((column - 1) * 0.23, 0.22 - row * 0.155, 0.045 + bump(t * 1.2 - row * 0.7 - column * 0.35) * 0.07))
      }
      cells.instanceMatrix.needsUpdate = true
    },
  }
}

/** Building blocks that hop and turn, one after the other. */
function blocks(look: Look): Ornament {
  const group = new THREE.Group()
  const cube = new RoundedBoxGeometry(0.17, 0.17, 0.17, 4, 0.022)
  const solid = lacquer(look.ink)
  const other = lacquer(CREAM)
  const cubes = [[-0.24, -0.26], [-0.04, -0.26], [0.16, -0.26], [-0.14, -0.08], [0.06, -0.08], [-0.04, 0.1]].map(([x = 0, y = 0], i) => {
    const mesh = new THREE.Mesh(cube, i === 3 || i === 4 ? solid : i === 5 ? gold(look) : other)
    mesh.position.set(x, y, 0.12)
    group.add(mesh)
    return { mesh, y }
  })
  return {
    group,
    tick: (t) =>
      cubes.forEach(({ mesh, y }, i) => {
        // only the top block has room to jump; the others shuffle
        mesh.position.y = y + (i === 5 ? bump(t * 1.3) * 0.12 : 0)
        mesh.rotation.y = i === 5 ? t * 0.9 : Math.sin(t * 0.8 + i) * 0.16
      }),
  }
}

/** The lion as a raised relief, one unit tall and centred. */
function lionGeometry() {
  const { paths } = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="${LION}"/></svg>`)
  const geometry = new THREE.ExtrudeGeometry(paths.flatMap((path) => path.toShapes()), { depth: 16, bevelEnabled: false })
  // SVG counts downwards; turning it over, rather than mirroring it, keeps the faces outward
  return geometry.center().rotateX(Math.PI).scale(1 / 512, 1 / 512, 1 / 512)
}

/** A gold seal with the lion and two ribbon tails. */
function seal(look: Look): Ornament {
  const group = new THREE.Group()
  const metal = gold(look)
  const edge = new THREE.Shape(
    Array.from({ length: 192 }, (_, i) => {
      const angle = (i / 192) * Math.PI * 2
      const radius = 0.27 * (1 + 0.035 * Math.cos(angle * 24))
      return new THREE.Vector2(Math.cos(angle) * radius, Math.sin(angle) * radius)
    }),
  )
  const disc = new THREE.Mesh(new THREE.ExtrudeGeometry(edge, { depth: 0.022, bevelSize: 0.011, bevelThickness: 0.013, bevelSegments: 3 }), metal)
  disc.position.z = 0.033
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.224, 0.008, 10, 64), metal)
  ring.position.z = 0.07
  const lion = new THREE.Mesh(lionGeometry(), new THREE.MeshStandardMaterial({ color: '#5a3208', metalness: 0.6, roughness: 0.45 }))
  lion.scale.setScalar(0.32)
  lion.position.z = 0.072
  const face = new THREE.Group()
  face.add(disc, ring, lion)
  const tail = new THREE.ExtrudeGeometry(
    new THREE.Shape([[-0.07, 0], [0.07, 0], [0.07, -0.48], [0, -0.41], [-0.07, -0.48]].map(([x, y]) => new THREE.Vector2(x, y))),
    { depth: 0.009, bevelEnabled: false },
  )
  const cloth = new THREE.MeshStandardMaterial({ color: look.spine, roughness: 0.7 })
  const tails = [-1, 1].map((way) => {
    const mesh = new THREE.Mesh(tail, cloth)
    mesh.position.set(way * 0.07, 0, 0.006 + way * 0.005)
    group.add(mesh)
    return { mesh, way }
  })
  group.add(face)
  return {
    group,
    tick: (t) => {
      face.rotation.z = Math.sin(t * 0.7) * 0.1
      tails.forEach(({ mesh, way }) => (mesh.rotation.z = way * (0.24 + Math.sin(t * 1.2 + way) * 0.03)))
    },
  }
}

/** A two-handled gold cup on a dark foot, turning slowly. */
function cup(look: Look): Ornament {
  const group = new THREE.Group()
  const metal = gold(look)
  const profile = [
    [0, -0.2], [0.1, -0.2], [0.105, -0.185], [0.05, -0.16], [0.026, -0.12], [0.024, -0.08], [0.045, -0.06], [0.024, -0.04],
    [0.07, -0.01], [0.125, 0.05], [0.152, 0.13], [0.16, 0.25], [0.17, 0.262], [0.16, 0.272], [0.148, 0.255], [0.138, 0.13], [0.1, 0.05], [0, 0.01],
  ].map(([x, y]) => new THREE.Vector2(x, y))
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.13, 0.085, 40), lacquer('#18181a'))
  foot.position.y = -0.243
  const turning = new THREE.Group()
  turning.add(new THREE.Mesh(new THREE.LatheGeometry(profile, 56), metal), foot)
  const handle = new THREE.TorusGeometry(0.078, 0.013, 12, 36, Math.PI * 1.15)
  for (const way of [-1, 1]) {
    const mesh = new THREE.Mesh(handle, metal)
    mesh.position.set(way * 0.155, 0.135, 0)
    mesh.rotation.set(0, way < 0 ? Math.PI : 0, -Math.PI * 0.575)
    turning.add(mesh)
  }
  turning.scale.setScalar(1.15)
  turning.position.z = 0.23
  group.add(turning)
  return { group, tick: (t) => (turning.rotation.y = t * 0.7) }
}

const MAKERS: Record<OrnamentKind, (look: Look) => Ornament> = { network, cylinders, frames, brackets, table, blocks, seal, cup }

export const makeOrnament = (kind: OrnamentKind, look: Look) => MAKERS[kind](look)
