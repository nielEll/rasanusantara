import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useRadialTexture } from './materials'

const COUNT = 9

export default function Steam({ compact = false, reducedMotion = false }) {
  const texture = useRadialTexture()
  const meshes = useRef([])
  const { camera } = useThree()
  const count = compact ? 5 : COUNT

  const puffs = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => ({
        x: (index % 3) * 0.3 - 0.3,
        z: ((index * 7) % 5) * 0.16 - 0.32,
        offset: index / count,
        speed: 0.12 + (index % 3) * 0.025,
        size: 0.28 + (index % 4) * 0.1,
        drift: (index % 2 === 0 ? 1 : -1) * (0.06 + index * 0.008),
      })),
    [count],
  )

  useFrame(({ clock }) => {
    if (reducedMotion) return
    const time = clock.elapsedTime

    meshes.current.forEach((mesh, index) => {
      if (!mesh) return
      const puff = puffs[index]
      const progress = (time * puff.speed + puff.offset) % 1
      mesh.position.y = 0.05 + progress * 1.4
      mesh.position.x = puff.x + Math.sin(progress * 4.2 + index) * 0.16 + puff.drift * progress
      mesh.position.z = puff.z + Math.cos(progress * 3.4 + index) * 0.08
      const scale = puff.size * (0.55 + progress * 1.15)
      mesh.scale.setScalar(scale)
      mesh.material.opacity = Math.sin(progress * Math.PI) * 0.16
      mesh.quaternion.copy(camera.quaternion)
    })
  })

  return (
    <group position={[0.35, 0.72, 0.3]}>
      {puffs.map((puff, index) => (
        <mesh
          key={index}
          ref={(node) => {
            meshes.current[index] = node
          }}
          position={[puff.x, 0.2 + index * 0.1, puff.z]}
          scale={puff.size}
        >
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial
            map={texture}
            transparent
            opacity={reducedMotion ? 0.05 : 0.1}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            color="#fff4e5"
          />
        </mesh>
      ))}
    </group>
  )
}
