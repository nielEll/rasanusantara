import { Suspense, useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei'
import * as THREE from 'three'
import { gsap } from '../lib/gsap'
import { useReducedMotion } from '../hooks/useReducedMotion'
import RendangDish from './food/RendangDish'
import { StarAnise, Chili, LimeWedge, CinnamonSticks } from './food/Details'
import { HeroPedestal, SceneLights } from './Stage'
import Steam from './Steam'

function FloatingSpices({ reducedMotion }) {
  const groupRef = useRef(null)
  const materials = useMemo(
    () => ({
      starAnise: new THREE.MeshStandardMaterial({ color: '#56341c', roughness: 0.52 }),
      chili: new THREE.MeshPhysicalMaterial({
        color: '#a6331d',
        roughness: 0.36,
        clearcoat: 0.3,
      }),
      stem: new THREE.MeshStandardMaterial({ color: '#5b6d36', roughness: 0.7 }),
      limeFlesh: new THREE.MeshStandardMaterial({ color: '#e5e5a8', roughness: 0.65 }),
      limeRind: new THREE.MeshStandardMaterial({ color: '#8a9e39', roughness: 0.5 }),
      woodDark: new THREE.MeshStandardMaterial({ color: '#5d3b23', roughness: 0.72 }),
    }),
    [],
  )

  useEffect(
    () => () => {
      Object.values(materials).forEach((material) => material.dispose())
    },
    [materials],
  )

  useFrame(({ clock }) => {
    if (!groupRef.current || reducedMotion) return
    const time = clock.elapsedTime
    groupRef.current.rotation.y = Math.sin(time * 0.18) * 0.14
    groupRef.current.position.y = Math.sin(time * 0.55) * 0.06
  })

  return (
    <group ref={groupRef}>
      <StarAnise
        materials={materials}
        position={[2.35, 1.45, 0.35]}
        rotation={[0.55, 0.4, 0.2]}
        scale={1.2}
      />
      <Chili
        materials={materials}
        position={[-2.45, 0.9, 0.55]}
        rotation={[0.1, -0.4, 0.55]}
        scale={1.45}
      />
      <CinnamonSticks
        materials={materials}
        position={[2.35, -0.1, -0.45]}
        rotation={[0.9, 0.2, 0.3]}
        scale={1.1}
      />
      <LimeWedge
        materials={materials}
        position={[-2.35, 0.4, 0.1]}
        rotation={[0.5, 0.6, 0.2]}
        scale={1.1}
      />
    </group>
  )
}

function HeroRig({ ready, paused }) {
  const reducedMotion = useReducedMotion()
  const entranceRef = useRef(null)
  const spinRef = useRef(null)
  const parallaxRef = useRef(null)
  const pointerRef = useRef({ x: 0, y: 0 })
  const smoothPointer = useRef({ x: 0, y: 0 })
  const { camera, size } = useThree()

  useLayoutEffect(() => {
    // Use the canvas width, not the viewport: on desktop the canvas is ~600px wide
    // and must not fall into the compact (phone) camera preset.
    const compact = size.width < 480
    camera.position.set(0, compact ? 2.75 : 2.85, compact ? 8.75 : 9.65)
    camera.fov = compact ? 36.5 : 32.5
    camera.lookAt(0, -0.14, 0)
    camera.updateProjectionMatrix()
  }, [camera, size.width])

  useEffect(() => {
    if (reducedMotion) return undefined
    const onPointerMove = (event) => {
      pointerRef.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointerRef.current.y = (event.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', onPointerMove)
  }, [reducedMotion])

  useLayoutEffect(() => {
    const entrance = entranceRef.current
    if (!entrance) return undefined

    const resetEntrance = () => {
      gsap.set(entrance.scale, { x: 1, y: 1, z: 1 })
      gsap.set(entrance.position, { y: 0 })
      gsap.set(entrance.rotation, { y: 0 })
    }

    if (reducedMotion) {
      resetEntrance()
      return undefined
    }

    gsap.set(entrance.scale, { x: 0.84, y: 0.84, z: 0.84 })
    gsap.set(entrance.position, { y: -0.3 })
    gsap.set(entrance.rotation, { y: -0.4 })

    if (!ready) return undefined

    const timeline = gsap.timeline({
      defaults: { duration: 1.7, ease: 'expo.out' },
    })
    timeline.to(entrance.scale, { x: 1, y: 1, z: 1 }, 0)
    timeline.to(entrance.position, { y: 0 }, 0)
    timeline.to(entrance.rotation, { y: 0 }, 0)

    return () => timeline.kill()
  }, [ready, reducedMotion])

  useFrame(({ clock }, delta) => {
    if (paused) return
    const time = clock.elapsedTime
    const smooth = smoothPointer.current
    const pointer = pointerRef.current

    smooth.x = THREE.MathUtils.damp(smooth.x, reducedMotion ? 0 : pointer.x, 3.2, delta)
    smooth.y = THREE.MathUtils.damp(smooth.y, reducedMotion ? 0 : pointer.y, 3.2, delta)

    if (spinRef.current) {
      spinRef.current.rotation.y =
        (reducedMotion ? 0 : time * 0.075) + smooth.x * 0.22
      spinRef.current.rotation.x = THREE.MathUtils.damp(
        spinRef.current.rotation.x,
        smooth.y * 0.06,
        3.5,
        delta,
      )
    }

    if (parallaxRef.current) {
      const scroll = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.2)
      const targetY = -scroll * 0.32 + (reducedMotion ? 0 : Math.sin(time * 0.6) * 0.03)
      parallaxRef.current.position.y = THREE.MathUtils.damp(
        parallaxRef.current.position.y,
        targetY,
        3,
        delta,
      )
      parallaxRef.current.position.x = THREE.MathUtils.damp(
        parallaxRef.current.position.x,
        smooth.x * 0.12,
        3,
        delta,
      )
      parallaxRef.current.rotation.z = THREE.MathUtils.damp(
        parallaxRef.current.rotation.z,
        smooth.x * 0.018 + scroll * 0.03,
        3,
        delta,
      )
    }
  })

  return (
    <group ref={parallaxRef}>
      <group ref={entranceRef}>
        <group ref={spinRef}>
          <HeroPedestal />
          <RendangDish position={[0, -0.56, 0]} scale={1.14} />
          <Steam compact={size.width < 480} reducedMotion={reducedMotion} />
        </group>
        <ContactShadows
          position={[0, -1.05, 0]}
          opacity={0.38}
          scale={8}
          blur={2.8}
          far={3.2}
          resolution={256}
          color="#3d1e10"
          frames={1}
        />
        <FloatingSpices reducedMotion={reducedMotion} />
      </group>
    </group>
  )
}

export default function HeroScene({ ready, paused }) {
  return (
    <Canvas
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 2.85, 9.65], fov: 32.5, near: 0.1, far: 40 }}
      frameloop={paused ? 'never' : 'always'}
      style={{ pointerEvents: 'none' }}
      onCreated={({ gl }) => {
        gl.toneMappingExposure = 1.02
      }}
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        <SceneLights tone="light" />
        <HeroRig ready={ready} paused={paused} />
      </Suspense>
    </Canvas>
  )
}
