import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { useReducedMotion } from 'motion/react'
import { SceneCanvas } from './SceneCanvas'
import { Stage } from './Stage'
import { CarouselModel } from './CarouselModel'

const EXPLORER_PARTS: Record<string, { nodes: string[]; ghost?: boolean }> = {
  cassette: { nodes: ['Tray', 'Rotor', 'Lid', 'Shutter', 'Hub'] },
  knob: { nodes: ['Knob'] },
  drive: { nodes: ['Drive'], ghost: true },
  chute: { nodes: ['Chute'], ghost: true },
  console: { nodes: ['Screen', 'Button'] },
  electronics: { nodes: ['Electronics'], ghost: true },
  bin: { nodes: ['Drawer', 'Cup'] },
}

const INITIAL_TARGET: [number, number, number] = [0, 4.6, 0]

// Keeps the user's orbit direction but eases the distance and target height to frame each view.
export type ExplorerView = 'assembled' | 'exploded' | 'travel'

const FRAMING: Record<ExplorerView, { y: number; distance: number }> = {
  assembled: { y: 3.3, distance: 23 },
  exploded: { y: 4.6, distance: 31 },
  travel: { y: 4.4, distance: 26 },
}

function Dolly({ view }: { view: ExplorerView }) {
  const offset = useRef(new THREE.Vector3())
  useFrame(({ camera, controls }, delta) => {
    const orbit = controls as unknown as { target: THREE.Vector3; update: () => void } | null
    if (!orbit) return
    orbit.target.y = THREE.MathUtils.damp(orbit.target.y, FRAMING[view].y, 3, delta)
    offset.current.copy(camera.position).sub(orbit.target)
    offset.current.setLength(THREE.MathUtils.damp(offset.current.length(), FRAMING[view].distance, 3, delta))
    camera.position.copy(orbit.target).add(offset.current)
    orbit.update()
  })
  return null
}

type ExplorerSceneProps = {
  active: string
  view: ExplorerView
}

export function ExplorerScene({ active, view }: ExplorerSceneProps) {
  const [interacted, setInteracted] = useState(false)
  const reduced = useReducedMotion()
  const part = EXPLORER_PARTS[active]

  return (
    <SceneCanvas
      className="h-full w-full"
      dpr={[1, 1.75]}
      camera={{ position: [15, 15.5, 24], fov: 32 }}
      gl={{ alpha: true, antialias: true }}
      shadows
    >
      <Stage />
      <CarouselModel
        explode={view === 'exploded' ? 1 : 0}
        lift={view === 'travel' ? 1 : 0}
        highlight={part?.nodes ?? null}
        ghostShell={view === 'assembled' && !!part?.ghost}
      />
      <Dolly view={view} />
      <OrbitControls
        makeDefault
        target={INITIAL_TARGET}
        enableZoom={false}
        enablePan={false}
        minDistance={14}
        maxDistance={38}
        minPolarAngle={0.35}
        maxPolarAngle={1.4}
        autoRotate={!interacted && !reduced}
        autoRotateSpeed={0.55}
        enableDamping
        dampingFactor={0.08}
        onStart={() => setInteracted(true)}
      />
    </SceneCanvas>
  )
}
