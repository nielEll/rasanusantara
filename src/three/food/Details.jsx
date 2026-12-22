import { useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

export function StarAnise({ materials, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) {
  const shape = useMemo(() => {
    const points = 8
    const star = new THREE.Shape()
    for (let index = 0; index < points * 2; index += 1) {
      const radius = index % 2 === 0 ? 0.34 : 0.1
      const angle = (index / (points * 2)) * Math.PI * 2
      const x = Math.cos(angle) * radius
      const y = Math.sin(angle) * radius
      if (index === 0) star.moveTo(x, y)
      else star.lineTo(x, y)
    }
    star.closePath()
    return star
  }, [])

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} material={materials.starAnise}>
        <extrudeGeometry
          args={[
            shape,
            {
              depth: 0.055,
              steps: 1,
              bevelEnabled: true,
              bevelThickness: 0.022,
              bevelSize: 0.022,
              bevelSegments: 2,
            },
          ]}
        />
      </mesh>
      <mesh position={[0, 0.035, 0]} material={materials.starAnise}>
        <sphereGeometry args={[0.085, 10, 8]} />
      </mesh>
    </group>
  )
}

export function Chili({ materials, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) {
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.28, 0, 0),
        new THREE.Vector3(-0.1, 0.02, 0),
        new THREE.Vector3(0.1, 0.0, 0.03),
        new THREE.Vector3(0.22, -0.01, 0.08),
        new THREE.Vector3(0.36, 0.01, 0.14),
      ]),
    [],
  )

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh material={materials.chili}>
        <tubeGeometry args={[curve, 20, 0.045, 6, false]} />
      </mesh>
      <mesh
        position={[-0.33, 0.01, 0]}
        rotation={[0, 0, Math.PI / 2]}
        material={materials.stem}
      >
        <cylinderGeometry args={[0.012, 0.022, 0.13, 5]} />
      </mesh>
    </group>
  )
}

export function LimeWedge({ materials, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) {
  const shape = useMemo(() => {
    const wedge = new THREE.Shape()
    wedge.absarc(0, 0, 0.32, 0, Math.PI, false)
    wedge.lineTo(0.32, 0)
    return wedge
  }, [])

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        material={[materials.limeFlesh, materials.limeRind]}
      >
        <extrudeGeometry
          args={[
            shape,
            {
              depth: 0.16,
              steps: 1,
              bevelEnabled: true,
              bevelThickness: 0.025,
              bevelSize: 0.02,
              bevelSegments: 2,
            },
          ]}
        />
      </mesh>
    </group>
  )
}

export function GarnishLeaf({
  materials,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
}) {
  const shape = useMemo(() => {
    const leaf = new THREE.Shape()
    leaf.moveTo(0, -0.32)
    leaf.bezierCurveTo(0.2, -0.18, 0.2, 0.16, 0, 0.38)
    leaf.bezierCurveTo(-0.2, 0.16, -0.2, -0.18, 0, -0.32)
    return leaf
  }, [])

  return (
    <mesh position={position} rotation={rotation} scale={scale} material={materials.leafLight}>
      <shapeGeometry args={[shape, 12]} />
    </mesh>
  )
}

const peppercornPositions = [
  [-1.25, 0.18, 0.85],
  [-1.1, 0.16, 1.02],
  [-0.88, 0.16, 0.9],
  [-1.35, 0.16, 0.55],
  [1.48, 0.15, 0.38],
  [1.28, 0.15, 0.62],
  [1.05, 0.14, 1.1],
  [-0.15, 0.14, 1.18],
  [0.2, 0.14, 1.28],
  [0.42, 0.15, 1.06],
  [1.62, 0.14, -0.15],
  [-1.55, 0.14, -0.42],
]

export function Peppercorns({ materials, position = [0, 0, 0] }) {
  const meshRef = useRef(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  useLayoutEffect(() => {
    if (!meshRef.current) return
    peppercornPositions.forEach(([x, y, z], index) => {
      dummy.position.set(x, y, z)
      dummy.rotation.set(index * 0.6, index * 0.9, index * 0.4)
      const size = 0.7 + (index % 3) * 0.12
      dummy.scale.setScalar(size)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(index, dummy.matrix)
    })
    meshRef.current.instanceMatrix.needsUpdate = true
  }, [dummy])

  return (
    <instancedMesh
      ref={meshRef}
      args={[undefined, undefined, peppercornPositions.length]}
      position={position}
      material={materials.peppercorn}
    >
      <sphereGeometry args={[0.04, 8, 6]} />
    </instancedMesh>
  )
}

export function CinnamonSticks({ materials, position = [0, 0, 0], rotation = [0, 0, 0] }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh rotation={[0, 0.3, Math.PI / 2]} position={[0, 0.035, 0]} material={materials.woodDark}>
        <cylinderGeometry args={[0.03, 0.045, 0.92, 8]} />
      </mesh>
      <mesh
        rotation={[0, -0.5, Math.PI / 2 - 0.08]}
        position={[0.16, 0.03, 0.16]}
        material={materials.woodDark}
      >
        <cylinderGeometry args={[0.026, 0.04, 0.72, 8]} />
      </mesh>
    </group>
  )
}

export function SambalBowl({
  materials,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
}) {
  const profile = useMemo(
    () => [
      new THREE.Vector2(0.02, 0),
      new THREE.Vector2(0.26, 0.01),
      new THREE.Vector2(0.34, 0.07),
      new THREE.Vector2(0.38, 0.18),
      new THREE.Vector2(0.33, 0.18),
      new THREE.Vector2(0.3, 0.09),
      new THREE.Vector2(0.08, 0.04),
      new THREE.Vector2(0, 0.035),
    ],
    [],
  )

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh material={materials.bowl}>
        <latheGeometry args={[profile, 40]} />
      </mesh>
      <mesh position={[0, 0.145, 0]} scale={[0.3, 0.045, 0.3]} material={materials.chili}>
        <sphereGeometry args={[1, 24, 12]} />
      </mesh>
      {[
        [0.08, 0.19, 0.05],
        [-0.07, 0.19, 0.09],
        [0.02, 0.195, -0.09],
      ].map((point, index) => (
        <mesh
          key={index}
          position={point}
          scale={[0.035, 0.025, 0.035]}
          material={materials.chili}
        >
          <sphereGeometry args={[1, 8, 6]} />
        </mesh>
      ))}
    </group>
  )
}
