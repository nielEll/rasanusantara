import { useMemo } from 'react'
import * as THREE from 'three'

export function CeramicPlate({ materials, scale = 1, position = [0, 0, 0] }) {
  const profile = useMemo(
    () => [
      new THREE.Vector2(0, -0.17),
      new THREE.Vector2(1.05, -0.17),
      new THREE.Vector2(1.66, -0.13),
      new THREE.Vector2(1.85, -0.03),
      new THREE.Vector2(1.9, 0.07),
      new THREE.Vector2(1.83, 0.115),
      new THREE.Vector2(1.7, 0.075),
      new THREE.Vector2(1.2, 0.012),
      new THREE.Vector2(0, 0.005),
    ],
    [],
  )

  return (
    <group position={position} scale={scale}>
      <mesh material={materials.ceramic}>
        <latheGeometry args={[profile, 96]} />
      </mesh>
      <mesh position={[0, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.71, 1.735, 96]} />
        <meshBasicMaterial color="#a4523a" transparent opacity={0.25} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

export function RectTray({ materials }) {
  return (
    <group>
      <mesh position={[0, -0.09, 0]} material={materials.terracotta}>
        <boxGeometry args={[3.98, 0.035, 2.72]} />
      </mesh>
      <mesh position={[0, 0, 0]} material={materials.woodDark}>
        <boxGeometry args={[3.8, 0.16, 2.56]} />
      </mesh>
      <mesh position={[0, 0.085, 0]} material={materials.leaf}>
        <boxGeometry args={[3.56, 0.02, 2.34]} />
      </mesh>
      <mesh position={[0, 0.098, 0]} material={materials.leafLight}>
        <boxGeometry args={[3.34, 0.006, 2.14]} />
      </mesh>
    </group>
  )
}

export function Saucer({ materials, position = [0, 0, 0] }) {
  const profile = useMemo(
    () => [
      new THREE.Vector2(0, -0.07),
      new THREE.Vector2(0.65, -0.07),
      new THREE.Vector2(1.02, -0.02),
      new THREE.Vector2(1.12, 0.04),
      new THREE.Vector2(1.06, 0.075),
      new THREE.Vector2(0.92, 0.03),
      new THREE.Vector2(0.4, 0.0),
      new THREE.Vector2(0, 0.0),
    ],
    [],
  )

  return (
    <group position={position}>
      <mesh material={materials.saucer}>
        <latheGeometry args={[profile, 64]} />
      </mesh>
      <mesh position={[0, 0.045, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.96, 0.975, 64]} />
        <meshBasicMaterial color="#a4523a" transparent opacity={0.22} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}
