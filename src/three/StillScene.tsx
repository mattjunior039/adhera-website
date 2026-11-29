import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import * as THREE from 'three'
import { SceneCanvas } from './SceneCanvas'
import { Stage } from './Stage'
import { CarouselModel } from './CarouselModel'

// Slow yaw plus a docked -> lifted -> docked loop that shows the cassette leaving as a travel pillbox.
function TravelLoop() {
  const group = useRef<THREE.Group>(null)
  const reduced = useReducedMotion()
  const [lifted, setLifted] = useState(reduced ? 1 : 0)

  useFrame((state) => {
    if (reduced) return
    const t = state.clock.elapsedTime
    if (group.current) group.current.rotation.y = -0.5 + Math.sin(t * 0.12) * 0.3
    const next = t % 9 > 3.5 && t % 9 < 7.5 ? 1 : 0
    if (next !== lifted) setLifted(next)
  })

  return (
    <group ref={group} rotation-y={-0.5}>
      <CarouselModel lift={lifted} />
    </group>
  )
}

export function StillScene() {
  return (
    <SceneCanvas
      className="h-full w-full"
      dpr={[1, 1.75]}
      camera={{ position: [12, 13, 18], fov: 30 }}
      onCreated={({ camera }) => camera.lookAt(0, 4.0, 0)}
      gl={{ alpha: true, antialias: true }}
      shadows
    >
      <Stage />
      <TravelLoop />
    </SceneCanvas>
  )
}
