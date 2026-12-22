import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFoodMaterials } from '../materials'
import { createOrganicGeometry } from './geometry'
import { CeramicPlate } from './Plate'
import {
  Chili,
  CinnamonSticks,
  GarnishLeaf,
  LimeWedge,
  Peppercorns,
  SambalBowl,
  StarAnise,
} from './Details'

const chunks = [
  { position: [0.5, 0.32, 0.28], size: [0.7, 0.44, 0.54], rotation: [0.12, 0.32, 0.04], light: false },
  { position: [0.92, 0.3, 0.02], size: [0.56, 0.42, 0.54], rotation: [-0.1, 0.8, 0.16], light: true },
  { position: [0.3, 0.29, 0.6], size: [0.58, 0.38, 0.48], rotation: [0.16, -0.3, 0.08], light: false },
  { position: [0.74, 0.58, 0.14], size: [0.5, 0.36, 0.44], rotation: [0.24, 0.2, -0.08], light: true },
  { position: [0.42, 0.58, 0.42], size: [0.42, 0.3, 0.36], rotation: [-0.08, 0.5, 0.12], light: false },
  { position: [1.02, 0.18, 0.42], size: [0.5, 0.3, 0.42], rotation: [0.18, 0.1, 0.18], light: true },
]

const grainPositions = Array.from({ length: 120 }, (_, index) => {
  const angle = index * 2.399963
  const theta = Math.acos(1 - (index + 0.5) / 120)
  const sinTheta = Math.sin(theta)
  const cosTheta = Math.cos(theta)
  return {
    x: -0.6 + Math.cos(angle) * sinTheta * 0.69,
    y: 0.132 + cosTheta * 0.43,
    z: -0.06 + Math.sin(angle) * sinTheta * 0.6,
    rotation: angle,
    scale: 0.7 + (index % 4) * 0.12,
    tilt: ((index * 7) % 11) / 11 - 0.5,
  }
})

function RiceGrains({ materials }) {
  const meshRef = useRef(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  useLayoutEffect(() => {
    if (!meshRef.current) return
    grainPositions.forEach((grain, index) => {
      dummy.position.set(grain.x, grain.y, grain.z)
      dummy.rotation.set(0, grain.rotation, Math.PI / 2 + grain.tilt * 0.8)
      dummy.scale.setScalar(grain.scale)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(index, dummy.matrix)
    })
    meshRef.current.instanceMatrix.needsUpdate = true
  }, [dummy])

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, grainPositions.length]} material={materials.rice}>
      <capsuleGeometry args={[0.012, 0.032, 2, 4]} />
    </instancedMesh>
  )
}

function BananaLeaf({ materials }) {
  const shape = useMemo(() => {
    const leaf = new THREE.Shape()
    leaf.moveTo(0, -1.72)
    leaf.bezierCurveTo(0.85, -1.1, 1.2, -0.15, 0.92, 0.62)
    leaf.bezierCurveTo(0.72, 1.18, 0.3, 1.56, 0, 1.68)
    leaf.bezierCurveTo(-0.3, 1.56, -0.72, 1.18, -0.92, 0.62)
    leaf.bezierCurveTo(-1.2, -0.15, -0.85, -1.1, 0, -1.72)
    return leaf
  }, [])

  return (
    <group position={[0, 0.125, 0]} rotation={[-Math.PI / 2, 0, -0.13]}>
      <mesh material={materials.leaf} position={[0, 0, -0.006]}>
        <shapeGeometry args={[shape, 24]} />
      </mesh>
      <mesh material={materials.leafLight} position={[0, 0, 0.004]}>
        <shapeGeometry args={[shape, 24]} />
      </mesh>
      <mesh position={[0, 0, 0.012]} material={materials.leaf}>
        <boxGeometry args={[0.014, 3.15, 0.004]} />
      </mesh>
      {[-1.05, -0.55, 0.1, 0.6, 1.05].map((y, index) => (
        <group key={y}>
          <mesh
            position={[0.28, y, 0.011]}
            rotation={[0, 0, -0.65]}
            material={materials.leaf}
          >
            <boxGeometry args={[0.008, 0.55 - Math.abs(index - 2) * 0.07, 0.003]} />
          </mesh>
          <mesh
            position={[-0.28, y, 0.011]}
            rotation={[0, 0, 0.65]}
            material={materials.leaf}
          >
            <boxGeometry args={[0.008, 0.55 - Math.abs(index - 2) * 0.07, 0.003]} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

export default function RendangDish({ scale = 1, position = [0, 0, 0] }) {
  const materials = useFoodMaterials()
  const chunkGeometry = useMemo(
    () => createOrganicGeometry({ widthSegments: 14, heightSegments: 10, amount: 0.13 }),
    [],
  )

  useEffect(() => () => chunkGeometry.dispose(), [chunkGeometry])

  return (
    <group scale={scale} position={position}>
      <CeramicPlate materials={materials} />

      <BananaLeaf materials={materials} />

      <mesh
        position={[-0.6, 0.13, -0.06]}
        scale={[0.68, 0.42, 0.59]}
        material={materials.rice}
      >
        <sphereGeometry args={[1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </mesh>
      <RiceGrains materials={materials} />

      <mesh
        position={[0.63, 0.16, 0.2]}
        scale={[0.78, 0.055, 0.56]}
        material={materials.sauce}
      >
        <sphereGeometry args={[1, 32, 12]} />
      </mesh>

      {chunks.map((chunk, index) => (
        <mesh
          key={index}
          geometry={chunkGeometry}
          position={chunk.position}
          rotation={chunk.rotation}
          scale={[
            chunk.size[0] * 0.52,
            chunk.size[1] * 0.55,
            chunk.size[2] * 0.53,
          ]}
          material={chunk.light ? materials.rendangLight : materials.rendang}
        />
      ))}

      <StarAnise
        materials={materials}
        position={[0.68, 0.78, 0.22]}
        rotation={[0, 0.48, 0.08]}
        scale={0.78}
      />

      <CinnamonSticks
        materials={materials}
        position={[-0.05, 0.14, 1.06]}
        rotation={[0, 0.32, 0]}
      />

      <Chili
        materials={materials}
        position={[-0.33, 0.15, 0.88]}
        rotation={[0, -0.55, 0]}
        scale={0.92}
      />

      <LimeWedge
        materials={materials}
        position={[-1.22, 0.14, 0.62]}
        rotation={[0, 0.55, 0]}
        scale={1.05}
      />

      <LimeWedge
        materials={materials}
        position={[1.3, 0.14, 0.58]}
        rotation={[0, -0.75, 0]}
        scale={0.8}
      />

      <SambalBowl
        materials={materials}
        position={[1.32, 0.13, -0.42]}
        rotation={[0, -0.2, 0]}
        scale={0.95}
      />

      <GarnishLeaf
        materials={materials}
        position={[-0.98, 0.18, 0.02]}
        rotation={[-Math.PI / 2, 0, 1.1]}
        scale={0.9}
      />
      <GarnishLeaf
        materials={materials}
        position={[0.02, 0.19, 0.68]}
        rotation={[-Math.PI / 2, 0, -0.45]}
        scale={0.6}
      />
      <GarnishLeaf
        materials={materials}
        position={[1.18, 0.18, 0.06]}
        rotation={[-Math.PI / 2, 0, 2.1]}
        scale={0.55}
      />

      <Peppercorns materials={materials} />
    </group>
  )
}
