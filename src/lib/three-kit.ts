import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

/** A canvas drawing as a texture. */
export function paint(width: number, height: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (ctx) draw(ctx)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

export const lacquer = (color: string) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.36, clearcoat: 0.7, clearcoatRoughness: 0.18 })

/** Metal shows little but reflections, so it gets brighter ones than its surroundings do. */
export const gold = (reflections: THREE.Texture) =>
  new THREE.MeshStandardMaterial({ color: '#ffc65c', metalness: 1, roughness: 0.24, envMap: reflections, envMapIntensity: 2.1 })

/** The light of a plain room, for reflections. */
export function roomLight(renderer: THREE.WebGLRenderer) {
  const pmrem = new THREE.PMREMGenerator(renderer)
  const room = new RoomEnvironment()
  const environment = pmrem.fromScene(room, 0.04)
  room.dispose()
  pmrem.dispose()
  return environment
}

/** Frees everything a scene holds on the graphics card, and the card itself: browsers allow only a few at once. */
export function release(renderer: THREE.WebGLRenderer, scene: THREE.Scene) {
  scene.traverse((object) => {
    if (object instanceof THREE.Light) object.dispose()
    if (!(object instanceof THREE.Mesh || object instanceof THREE.Points || object instanceof THREE.Line)) return
    object.geometry.dispose()
    if (object instanceof THREE.InstancedMesh) object.dispose()
    for (const material of [object.material].flat() as THREE.Material[]) {
      for (const value of Object.values(material)) if (value instanceof THREE.Texture) value.dispose()
      material.dispose()
    }
  })
  renderer.dispose()
  renderer.forceContextLoss()
}
