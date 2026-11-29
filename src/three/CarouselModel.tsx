import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

// Geometry comes from the MedCarousel M2 CAD (cad/assembly.scad), exported per part group in the
// assembled world frame: 1 unit = 25 mm, Y up, front (button, cup) toward +Z, rotor axis at the origin.
const MODEL_URL = `${import.meta.env.BASE_URL}models/adhera-carousel.glb`
const MM = 1 / 25
const PITCH = (12 * Math.PI) / 180
const INDEX_COUNT = 30 // 28 compartments + 2-position HOME sector

const CASSETTE_PARTS = ['Tray', 'Rotor', 'Lid', 'Shutter', 'Hub', 'Knob'] as const
const ROTATING = new Set(['Rotor', 'Hub', 'Knob'])

type MaterialSpec = {
  color: string
  roughness?: number
  metalness?: number
  clearcoat?: number
  opacity?: number
}

const MATERIALS: Record<string, MaterialSpec> = {
  Shell: { color: '#eeeee8', roughness: 0.48, clearcoat: 0.35 },
  Deck: { color: '#e2e5df', roughness: 0.6 },
  Tray: { color: '#f4f4f0', roughness: 0.5, clearcoat: 0.2 },
  Rotor: { color: '#e7ebe6', roughness: 0.55 },
  Lid: { color: '#b4cfc1', roughness: 0.08, clearcoat: 1, opacity: 0.4 },
  Shutter: { color: '#8fb4a2', roughness: 0.12, clearcoat: 1, opacity: 0.62 },
  Hub: { color: '#dfe3de', roughness: 0.45 },
  Knob: { color: '#5f8f78', roughness: 0.4, clearcoat: 0.5 },
  Screen: { color: '#121a17', roughness: 0.18, clearcoat: 1 },
  Button: { color: '#2f5d50', roughness: 0.32, clearcoat: 0.8 },
  Cup: { color: '#6e9c86', roughness: 0.35, clearcoat: 0.6 },
  Drawer: { color: '#e8e8e2', roughness: 0.5 },
  Feet: { color: '#2b302e', roughness: 0.85 },
  Bottom: { color: '#4a504d', roughness: 0.7 },
  Drive: { color: '#b49a63', roughness: 0.38, metalness: 0.55 },
  Chute: { color: '#38423e', roughness: 0.55 },
  Electronics: { color: '#46524d', roughness: 0.55 },
  Lock: { color: '#8c938f', roughness: 0.4, metalness: 0.3 },
}

// Exploded-view offsets in scene units: vertical lift plus a push outward from the axis.
const EXPLODE: Record<string, { up: number; out: number }> = {
  Tray: { up: 1.5, out: 0 },
  Rotor: { up: 2.5, out: 0 },
  Lid: { up: 3.5, out: 0 },
  Shutter: { up: 3.9, out: 0 },
  Hub: { up: 4.5, out: 0 },
  Knob: { up: 5.2, out: 0 },
  Deck: { up: 0.75, out: 0 },
  Drive: { up: 0.35, out: 0 },
  Lock: { up: 0.5, out: 0.7 },
  Screen: { up: 0, out: 1.3 },
  Button: { up: 0, out: 1.6 },
  Cup: { up: -0.1, out: 2.4 },
  Drawer: { up: 0, out: 2.4 },
  Chute: { up: 0.15, out: 1.0 },
  Electronics: { up: 0, out: 1.5 },
  Bottom: { up: -0.8, out: 0 },
  Feet: { up: -1.25, out: 0 },
}

const PILL_COLORS = ['#f6f3ea', '#efd99b', '#e7b7ae', '#b7cde3', '#ffffff', '#d9c7e6']
const PILL_Y = (132 + 2.4 + 2.6) * MM // tray floor top + half a pill

type Pill = { index: number; x: number; z: number; angle: number; color: string; scale: number }

function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

function buildPills(): Pill[] {
  const rand = seeded(7)
  const pills: Pill[] = []
  for (let index = 1; index <= 28; index++) {
    // CAD: theta_of_index(i) = 270 - 12 i degrees in the XY plane; three.js z = -CAD y.
    const theta = ((270 - 12 * index) * Math.PI) / 180
    const count = 1 + Math.floor(rand() * 3)
    for (let p = 0; p < count; p++) {
      const r = (52 + rand() * 22) * MM
      const spread = (rand() - 0.5) * 0.09
      pills.push({
        index,
        x: Math.cos(theta + spread) * r,
        z: -Math.sin(theta + spread) * r,
        angle: rand() * Math.PI,
        color: PILL_COLORS[Math.floor(rand() * PILL_COLORS.length)],
        scale: 0.85 + rand() * 0.3,
      })
    }
  }
  return pills
}

export type CarouselModelProps = {
  /** 0 = assembled, 1 = fully exploded */
  explode?: number
  /** 0 = docked, 1 = cassette lifted off the base (travel mode) */
  lift?: number
  /** advance the carousel one 12-degree step every `stepEvery` seconds */
  stepping?: boolean
  stepEvery?: number
  /** part names to emphasise (Explorer) */
  highlight?: readonly string[] | null
  /** show the shell as a translucent ghost so the inside is visible */
  ghostShell?: boolean
  /** light the screen and button as if a dose were due */
  alert?: boolean
}

export function CarouselModel({
  explode = 0,
  lift = 0,
  stepping = false,
  stepEvery = 3,
  highlight = null,
  ghostShell = false,
  alert = false,
}: CarouselModelProps) {
  const gltf = useGLTF(MODEL_URL)
  const pills = useMemo(() => buildPills(), [])

  const parts = useMemo(() => {
    const result: Record<string, { group: THREE.Group; material: THREE.MeshPhysicalMaterial; dir: THREE.Vector3; base: MaterialSpec }> = {}
    gltf.scene.updateMatrixWorld(true)
    gltf.scene.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return
      // gltfpack keeps part names on the parent node; uncompressed exports name the mesh itself.
      const name = MATERIALS[object.name] ? object.name : (object.parent?.name ?? '')
      const spec = MATERIALS[name]
      if (!spec) return
      const material = new THREE.MeshPhysicalMaterial({
        color: spec.color,
        roughness: spec.roughness ?? 0.5,
        metalness: spec.metalness ?? 0,
        clearcoat: spec.clearcoat ?? 0,
        clearcoatRoughness: 0.3,
        transparent: spec.opacity !== undefined,
        opacity: spec.opacity ?? 1,
        depthWrite: spec.opacity === undefined,
        side: spec.opacity !== undefined ? THREE.DoubleSide : THREE.FrontSide,
      })
      const mesh = new THREE.Mesh(object.geometry, material)
      // Compressed (quantized) meshes carry a dequantizing transform; keep it.
      object.matrixWorld.decompose(mesh.position, mesh.quaternion, mesh.scale)
      mesh.castShadow = spec.opacity === undefined
      mesh.receiveShadow = true
      mesh.renderOrder = spec.opacity !== undefined ? 2 : 0
      const group = new THREE.Group()
      group.name = name
      group.add(mesh)
      const box = new THREE.Box3().setFromObject(object)
      const center = box.getCenter(new THREE.Vector3())
      const dir = new THREE.Vector3(center.x, 0, center.z)
      if (dir.lengthSq() > 1e-4) dir.normalize()
      result[name] = { group, material, dir, base: spec }
    })
    return result
  }, [gltf.scene])

  const pillMesh = useMemo(() => {
    const geometry = new THREE.CapsuleGeometry(1.9 * MM, 4.2 * MM, 4, 10)
    geometry.rotateZ(Math.PI / 2)
    const material = new THREE.MeshPhysicalMaterial({ roughness: 0.35, clearcoat: 0.6 })
    const mesh = new THREE.InstancedMesh(geometry, material, pills.length)
    mesh.castShadow = true
    mesh.frustumCulled = false // instances move after the bounding sphere is first computed
    pills.forEach((pill, i) => mesh.setColorAt(i, new THREE.Color(pill.color)))
    return mesh
  }, [pills])

  const state = useRef({ explode, lift, rotor: 0, target: 0, lastStep: 0, ghost: 0, alert: 0, dropAt: new Map<number, number>() })
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const accent = useMemo(() => new THREE.Color('#2a9d7f'), [])
  const glow = useMemo(() => new THREE.Color('#3f8f76'), [])

  useFrame((frame, delta) => {
    const s = state.current
    const t = frame.clock.elapsedTime
    s.explode = THREE.MathUtils.damp(s.explode, explode, 3.2, delta)
    s.lift = THREE.MathUtils.damp(s.lift, lift, 2.6, delta)
    s.ghost = THREE.MathUtils.damp(s.ghost, ghostShell ? 1 : 0, 4, delta)
    s.alert = THREE.MathUtils.damp(s.alert, alert ? 1 : 0, 3, delta)

    if (stepping && t - s.lastStep > stepEvery) {
      s.lastStep = t
      s.target += 1
      const atAperture = ((s.target % INDEX_COUNT) + INDEX_COUNT) % INDEX_COUNT
      if (atAperture >= 1 && atAperture <= 28) s.dropAt.set(atAperture, t)
    }
    s.rotor = THREE.MathUtils.damp(s.rotor, s.target, 3.5, delta)

    for (const [name, part] of Object.entries(parts)) {
      const e = EXPLODE[name] ?? { up: 0, out: 0 }
      const cassetteLift = (CASSETTE_PARTS as readonly string[]).includes(name) ? s.lift * 2.4 : 0
      part.group.position.set(part.dir.x * e.out * s.explode, e.up * s.explode + cassetteLift, part.dir.z * e.out * s.explode)
      if (ROTATING.has(name)) part.group.rotation.y = s.rotor * PITCH

      const isHighlighted = highlight?.includes(name) ?? false
      const dimmed = highlight && highlight.length > 0 && !isHighlighted
      const m = part.material
      m.emissive.copy(accent)
      m.emissiveIntensity = THREE.MathUtils.damp(m.emissiveIntensity, isHighlighted ? 0.55 : 0, 5, delta)
      let opacity = part.base.opacity ?? 1
      if (name === 'Shell' || name === 'Drawer') opacity = THREE.MathUtils.lerp(1, 0.16, s.ghost)
      if (dimmed && part.base.opacity === undefined && name !== 'Shell') opacity = Math.min(opacity, 0.35)
      m.opacity = THREE.MathUtils.damp(m.opacity, opacity, 5, delta)
      const translucent = m.opacity < 0.995
      if (m.transparent !== translucent) {
        m.transparent = translucent
        m.depthWrite = !translucent
        m.needsUpdate = true
      }
      if (name === 'Screen' || name === 'Button') {
        m.emissive.copy(name === 'Screen' ? glow : accent)
        m.emissiveIntensity = Math.max(m.emissiveIntensity, s.alert * (name === 'Screen' ? 0.35 : 0.6))
      }
    }

    // Pills ride on the rotor. The compartment that reaches the aperture drops through it.
    const rotor = parts.Rotor?.group
    if (rotor) {
      pillMesh.position.copy(rotor.position)
      pillMesh.rotation.y = rotor.rotation.y
    }
    pills.forEach((pill, i) => {
      const dropped = s.dropAt.get(pill.index)
      let y = PILL_Y
      let scale = pill.scale
      if (dropped !== undefined) {
        const since = t - dropped
        if (since < 0.9) {
          y -= Math.max(0, since - 0.25) ** 2 * 6
          scale *= since < 0.25 ? 1 : Math.max(0, 1 - (since - 0.25) / 0.65)
        } else if (since < stepEvery * 28) {
          scale = 0
        }
      }
      // Refill after a full turn: everything grows back while the HOME sector is over the aperture.
      const atAperture = ((s.target % INDEX_COUNT) + INDEX_COUNT) % INDEX_COUNT
      if (atAperture === 29) {
        s.dropAt.delete(pill.index)
        scale = pill.scale * Math.min(1, (t - s.lastStep) / 0.8)
      }
      dummy.position.set(pill.x, y, pill.z)
      dummy.rotation.set(0, pill.angle, 0)
      // Pills sit on the tray floor, so they are hidden while the rotor and tray are pulled apart.
      dummy.scale.setScalar(Math.max(scale * (1 - s.explode), 0.0001))
      dummy.updateMatrix()
      pillMesh.setMatrixAt(i, dummy.matrix)
    })
    pillMesh.instanceMatrix.needsUpdate = true
  })

  return (
    <group>
      {Object.values(parts).map((part) => (
        <primitive key={part.group.name} object={part.group} />
      ))}
      <primitive object={pillMesh} />
    </group>
  )
}

useGLTF.preload(MODEL_URL)
