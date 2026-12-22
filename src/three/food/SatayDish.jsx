import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { useFoodMaterials } from '../materials'
import { createOrganicGeometry } from './geometry'
import { RectTray } from './Plate'
import { GarnishLeaf, LimeWedge } from './Details'

const skewerRows = [
  { z: -0.78, rotation: -0.07 },
  { z: -0.26, rotation: 0.04 },
  { z: 0.26, rotation: -0.035 },
  { z: 0.78, rotation: 0.06 },
]

const piecePositions = [-0.94, -0.47, 0, 0.47, 0.94]

function Skewer({ materials, geometry, z, rotation }) {
  return (
    <group position={[0, 0.26, z]} rotation={[0, rotation, 0]}>
      <mesh rotation={[0, 0, Math.PI / 2]} material={materials.woodDark}>
        <cylinderGeometry args={[0.012, 0.018, 3.25, 6]} />
      </mesh>

      {piecePositions.map((x, index) => (
        <group
          key={x}
          position={[x, 0.045, 0]}
          rotation={[0, index % 2 === 0 ? -0.24 : 0.18, (index % 3 - 1) * 0.09]}
        >
          <mesh
            geometry={geometry}
            scale={[0.25, 0.165, 0.2]}
            material={index % 3 === 1 ? materials.chickenChar : materials.chicken}
          />
          <mesh
            position={[0, 0.145, 0]}
            rotation={[0, 0.15, 0.12]}
            scale={[0.16, 0.015, 0.055]}
            material={materials.chickenChar}
          />
        </group>
      ))}
    </group>
  )
}

function Lontong({ materials, position, rotation = 0, scale = 1 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]} scale={scale}>
      <mesh position={[0, 0.13, 0]} material={materials.rice}>
        <cylinderGeometry args={[0.17, 0.19, 0.26, 18]} />
      </mesh>
      <mesh position={[0, 0.262, 0]} rotation={[-Math.PI / 2, 0, 0]} material={materials.foam}>
        <circleGeometry args={[0.168, 18]} />
      </mesh>
    </group>
  )
}

function PeanutBowl({ materials }) {
  const profile = useMemo(
    () => [
      new THREE.Vector2(0.02, 0),
      new THREE.Vector2(0.28, 0.01),
      new THREE.Vector2(0.38, 0.08),
      new THREE.Vector2(0.42, 0.2),
      new THREE.Vector2(0.37, 0.2),
      new THREE.Vector2(0.33, 0.1),
      new THREE.Vector2(0.08, 0.04),
      new THREE.Vector2(0, 0.035),
    ],
    [],
  )

  return (
    <group position={[1.2, 0.11, 0.76]}>
      <mesh material={materials.bowl}>
        <latheGeometry args={[profile, 40]} />
      </mesh>
      <mesh position={[0, 0.165, 0]} scale={[0.33, 0.05, 0.33]} material={materials.peanut}>
        <sphereGeometry args={[1, 24, 12]} />
      </mesh>
      {[
        [0.1, 0.21, 0.06],
        [-0.08, 0.21, 0.1],
        [0.02, 0.22, -0.09],
      ].map((position, index) => (
        <mesh key={index} position={position} scale={0.035} material={materials.peanut}>
          <sphereGeometry args={[1, 8, 6]} />
        </mesh>
      ))}
    </group>
  )
}

export default function SatayDish({ scale = 1, position = [0, 0, 0] }) {
  const materials = useFoodMaterials()
  const pieceGeometry = useMemo(
    () => createOrganicGeometry({ widthSegments: 10, heightSegments: 7, amount: 0.15 }),
    [],
  )

  useEffect(() => () => pieceGeometry.dispose(), [pieceGeometry])

  return (
    <group scale={scale} position={position}>
      <RectTray materials={materials} />

      {skewerRows.map((row) => (
        <Skewer
          key={row.z}
          materials={materials}
          geometry={pieceGeometry}
          z={row.z}
          rotation={row.rotation}
        />
      ))}

      <PeanutBowl materials={materials} />

      <LimeWedge
        materials={materials}
        position={[-1.42, 0.18, 0.86]}
        rotation={[0, 0.4, 0]}
        scale={0.9}
      />
      <LimeWedge
        materials={materials}
        position={[1.48, 0.18, -0.84]}
        rotation={[0.2, -0.8, 0]}
        scale={0.82}
      />

      <Lontong materials={materials} position={[-1.42, 0.1, -0.88]} rotation={0.25} scale={0.95} />
      <Lontong materials={materials} position={[-1.08, 0.1, -0.78]} rotation={0.9} scale={0.8} />
      <Lontong materials={materials} position={[-1.5, 0.1, -0.6]} rotation={-0.3} scale={0.72} />

      <GarnishLeaf
        materials={materials}
        position={[-0.66, 0.19, 1.06]}
        rotation={[-Math.PI / 2, 0, 0.8]}
        scale={0.7}
      />
      <GarnishLeaf
        materials={materials}
        position={[0.82, 0.19, 1.08]}
        rotation={[-Math.PI / 2, 0, -0.4]}
        scale={0.6}
      />
      <GarnishLeaf
        materials={materials}
        position={[-1.3, 0.106, -0.74]}
        rotation={[-Math.PI / 2, 0, 0.5]}
        scale={1.05}
      />
    </group>
  )
}
