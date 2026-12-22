import { Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'

export function HeroPedestal() {
  return (
    <group>
      <mesh position={[0, -0.9, 0]}>
        <cylinderGeometry args={[1.82, 1.9, 0.26, 64]} />
        <meshStandardMaterial color="#74301d" roughness={0.55} metalness={0.05} />
      </mesh>
      <mesh position={[0, -0.76, 0]}>
        <cylinderGeometry args={[1.8, 1.8, 0.045, 64]} />
        <meshStandardMaterial color="#a54f31" roughness={0.46} metalness={0.04} />
      </mesh>
      <mesh position={[0, -0.733, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.5, 1.54, 64]} />
        <meshBasicMaterial color="#f4cba7" transparent opacity={0.3} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

export function ShowcaseStage() {
  return (
    <group>
      <mesh position={[0, -1.02, 0]}>
        <cylinderGeometry args={[1.94, 2.02, 0.3, 64]} />
        <meshStandardMaterial color="#2c1a10" roughness={0.46} metalness={0.16} />
      </mesh>
      <mesh position={[0, -0.855, 0]}>
        <cylinderGeometry args={[1.92, 1.92, 0.035, 64]} />
        <meshStandardMaterial color="#9a5034" roughness={0.42} metalness={0.2} />
      </mesh>
      <mesh position={[0, -1.19, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.55, 2.57, 96]} />
        <meshBasicMaterial color="#d57a4a" transparent opacity={0.2} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, -1.19, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.25, 3.26, 96]} />
        <meshBasicMaterial color="#d57a4a" transparent opacity={0.08} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

export function SceneLights({ tone = 'light' }) {
  const dark = tone === 'dark'

  return (
    <>
      <ambientLight intensity={dark ? 0.52 : 0.85} color="#fff1dd" />
      <directionalLight
        position={[4.5, 7, 5.5]}
        intensity={dark ? 3.5 : 2.4}
        color="#ffe7c9"
      />
      <directionalLight
        position={[-5, 3.5, 4]}
        intensity={dark ? 1.6 : 1.1}
        color="#ffc79c"
      />
      <spotLight
        position={[-3.8, 5.6, -3.5]}
        angle={0.62}
        penumbra={1}
        intensity={dark ? 165 : 70}
        distance={14}
        color="#ff9e60"
      />
      <pointLight
        position={[2.5, 2.2, 4.2]}
        intensity={dark ? 22 : 12}
        distance={11}
        color="#ffe2bf"
      />

      <Environment resolution={64} frames={1}>
        <Lightformer
          form="rect"
          intensity={dark ? 1.1 : 2.4}
          position={[0, 5, -3]}
          rotation={[0, 0, 0]}
          scale={[8, 4, 1]}
          color="#ffe7c9"
        />
        <Lightformer
          form="rect"
          intensity={dark ? 0.55 : 1.2}
          position={[-5, 2, 3]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[5, 4, 1]}
          color="#ffd0a4"
        />
        <Lightformer
          form="rect"
          intensity={dark ? 0.9 : 1.5}
          position={[5, 2.5, 2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[4, 4, 1]}
          color="#fff4e2"
        />
        <Lightformer
          form="circle"
          intensity={dark ? 1.7 : 1.4}
          position={[0, 4, 3]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[3, 3, 1]}
          color="#fffaf0"
        />
      </Environment>
    </>
  )
}
