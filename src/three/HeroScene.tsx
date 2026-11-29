import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import * as THREE from 'three'
import { SceneCanvas } from './SceneCanvas'
import { Stage } from './Stage'
import { CarouselModel } from './CarouselModel'

function HeroRig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null)
  const reduced = useReducedMotion()

  useFrame((state, delta) => {
    if (!group.current) return
    const baseY = reduced ? 0.42 : 0.42 + Math.sin(state.clock.elapsedTime * 0.2) * 0.2
    const targetY = baseY + state.pointer.x * 0.12
    const targetX = -state.pointer.y * 0.05
    const k = Math.min(1, delta * 2)
    group.current.rotation.y += (targetY - group.current.rotation.y) * k
    group.current.rotation.x += (targetX - group.current.rotation.x) * k
  })

  return <group ref={group}>{children}</group>
}

export function HeroScene() {
  const reduced = useReducedMotion()

  return (
    <SceneCanvas
      className="h-full w-full"
      dpr={[1, 1.75]}
      camera={{ position: [8.5, 17, 15], fov: 30 }}
      onCreated={({ camera }) => camera.lookAt(0, 3.3, 0)}
      gl={{ alpha: true, antialias: true }}
      shadows
    >
      <Stage />
      <HeroRig>
        <CarouselModel stepping={!reduced} stepEvery={3.2} alert />
      </HeroRig>
    </SceneCanvas>
  )
}
