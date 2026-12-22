import { Suspense, useLayoutEffect, useRef } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { ContactShadows, OrbitControls } from '@react-three/drei'
import { gsap } from '../lib/gsap'
import { useReducedMotion } from '../hooks/useReducedMotion'
import RendangDish from './food/RendangDish'
import SatayDish from './food/SatayDish'
import CoffeeDish from './food/CoffeeDish'
import { ShowcaseStage, SceneLights } from './Stage'

const dishOffsets = {
  rendang: -0.66,
  sate: -0.75,
  coffee: -0.76,
}

function DishIn({ children, reducedMotion }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    if (!ref.current || reducedMotion) return undefined
    const timeline = gsap.timeline()
    timeline
      .fromTo(
        ref.current.scale,
        { x: 0.82, y: 0.82, z: 0.82 },
        { x: 1, y: 1, z: 1, duration: 0.9, ease: 'expo.out' },
      )
      .fromTo(
        ref.current.rotation,
        { y: -0.35 },
        { y: 0, duration: 1.05, ease: 'power3.out' },
        0,
      )
    return () => timeline.kill()
  }, [reducedMotion])

  return <group ref={ref}>{children}</group>
}

function CameraRig() {
  const { camera, size } = useThree()

  useLayoutEffect(() => {
    const portrait = size.width < 620
    camera.position.set(0, portrait ? 1.8 : 1.8, portrait ? 7.75 : 7.55)
    camera.fov = portrait ? 39 : 36
    camera.lookAt(0, -0.4, 0)
    camera.updateProjectionMatrix()
  }, [camera, size.width])

  return null
}

function SceneContent({ activeDish, autoRotate, onInteract, reducedMotion }) {
  const dishKey = activeDish
  const offset = dishOffsets[dishKey] ?? -0.66

  return (
    <>
      <SceneLights tone="dark" />
      <CameraRig />
      <ShowcaseStage />
      <DishIn key={dishKey} reducedMotion={reducedMotion}>
        <group
          position={[0, offset, 0]}
          scale={activeDish === 'coffee' ? 1.14 : 1}
        >
          {activeDish === 'rendang' ? <RendangDish scale={1} /> : null}
          {activeDish === 'sate' ? <SatayDish scale={1} /> : null}
          {activeDish === 'coffee' ? <CoffeeDish scale={1} /> : null}
        </group>
      </DishIn>
      <ContactShadows
        position={[0, -1.22, 0]}
        opacity={0.55}
        scale={8}
        blur={2.6}
        far={3.4}
        resolution={256}
        color="#000000"
        frames={1}
      />
      <OrbitControls
        makeDefault
        enablePan={false}
        enableZoom={false}
        autoRotate={autoRotate && !reducedMotion}
        autoRotateSpeed={0.55}
        rotateSpeed={0.62}
        dampingFactor={0.06}
        minPolarAngle={Math.PI / 3.1}
        maxPolarAngle={Math.PI / 2.06}
        target={[0, -0.4, 0]}
        onStart={onInteract}
      />
    </>
  )
}

export default function ShowcaseScene({ activeDish, autoRotate, onInteract, paused }) {
  const reducedMotion = useReducedMotion()

  return (
    <Canvas
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 1.8, 7.55], fov: 36, near: 0.1, far: 45 }}
      frameloop={paused ? 'never' : 'always'}
      onCreated={({ gl }) => {
        gl.toneMappingExposure = 1.06
      }}
      aria-label={
        activeDish === 'sate'
          ? 'Model tiga dimensi sate ayam di atas piring'
          : activeDish === 'coffee'
            ? 'Model tiga dimensi es kopi gula aren'
            : 'Model tiga dimensi rendang nusantara di atas piring'
      }
      style={{ touchAction: 'pan-y' }}
    >
      <Suspense fallback={null}>
        <SceneContent
          activeDish={activeDish}
          autoRotate={autoRotate}
          onInteract={onInteract}
          reducedMotion={reducedMotion}
        />
      </Suspense>
    </Canvas>
  )
}
