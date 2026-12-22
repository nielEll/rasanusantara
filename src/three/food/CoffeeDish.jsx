import { RoundedBox } from '@react-three/drei'
import { useFoodMaterials } from '../materials'
import { Saucer } from './Plate'

const beanPositions = [
  { position: [-0.73, 0.085, 0.66], rotation: 0.3 },
  { position: [-0.52, 0.08, 0.82], rotation: 1.1 },
  { position: [0.7, 0.08, 0.72], rotation: 2.2 },
  { position: [0.82, 0.085, 0.92], rotation: 0.8 },
]

const iceData = [
  { position: [-0.14, 1.36, 0.1], rotation: [0.2, 0.4, 0.1], scale: 1 },
  { position: [0.16, 1.46, -0.1], rotation: [0.6, 0.1, 0.3], scale: 0.82 },
  { position: [-0.04, 1.53, 0.12], rotation: [0.1, 0.9, 0.2], scale: 0.88 },
  { position: [0.14, 1.28, 0.16], rotation: [0.4, 0.2, 0.6], scale: 0.75 },
  { position: [-0.2, 1.45, -0.06], rotation: [0.7, 0.3, 0.1], scale: 0.68 },
]

const dropletData = [
  [-0.36, 0.45, 0.25],
  [-0.4, 0.8, 0.12],
  [0.32, 0.6, 0.26],
  [0.4, 1.0, 0.08],
  [-0.25, 1.12, -0.3],
  [0.18, 0.3, 0.36],
  [0.34, 1.35, -0.2],
]

export default function CoffeeDish({ scale = 1, position = [0, 0, 0] }) {
  const materials = useFoodMaterials()

  return (
    <group scale={scale} position={position}>
      <Saucer materials={materials} />

      <group position={[0, 0.08, 0]}>
        <mesh position={[0, 0.7, 0]} material={materials.coffeeDrink}>
          <cylinderGeometry args={[0.352, 0.325, 1.4, 48]} />
        </mesh>
        <mesh position={[0, 1.405, 0]} rotation={[-Math.PI / 2, 0, 0]} material={materials.foam}>
          <circleGeometry args={[0.35, 48]} />
        </mesh>
        <mesh
          position={[0, 1.41, 0]}
          rotation={[-Math.PI / 2, 0, 0.7]}
          material={materials.peanut}
        >
          <ringGeometry args={[0.09, 0.19, 32, 1, 0, Math.PI * 1.2]} />
        </mesh>
        <mesh position={[0, 1.415, 0]} scale={[0.34, 0.028, 0.34]} material={materials.ice}>
          <sphereGeometry args={[1, 24, 10]} />
        </mesh>

        {iceData.map((ice, index) => (
          <RoundedBox
            key={index}
            args={[0.3, 0.26, 0.3]}
            radius={0.05}
            smoothness={2}
            position={ice.position}
            rotation={ice.rotation}
            scale={ice.scale}
            material={materials.ice}
          />
        ))}

        <mesh position={[0, 0.85, 0]} material={materials.glass}>
          <cylinderGeometry args={[0.47, 0.38, 1.72, 48, 1, true]} />
        </mesh>
        <mesh position={[0, -0.008, 0]} material={materials.glass}>
          <cylinderGeometry args={[0.38, 0.37, 0.04, 40]} />
        </mesh>
        <mesh position={[0, 1.712, 0]} rotation={[-Math.PI / 2, 0, 0]} material={materials.glass}>
          <torusGeometry args={[0.47, 0.012, 8, 48]} />
        </mesh>

        <mesh position={[0.1, 0.94, -0.03]} rotation={[0.04, 0, -0.13]} material={materials.wood}>
          <cylinderGeometry args={[0.018, 0.024, 1.95, 8]} />
        </mesh>

        {dropletData.map((positionDroplet, index) => (
          <mesh
            key={index}
            position={positionDroplet}
            scale={[0.03, 0.045, 0.025]}
            material={materials.ice}
          >
            <sphereGeometry args={[1, 6, 4]} />
          </mesh>
        ))}
      </group>

      {beanPositions.map((bean, index) => (
        <group key={index} position={bean.position} rotation={[0, bean.rotation, 0]}>
          <mesh scale={[0.12, 0.062, 0.078]} material={materials.rendang}>
            <sphereGeometry args={[1, 12, 8]} />
          </mesh>
          <mesh position={[0, 0.052, 0]} scale={[0.062, 0.009, 0.008]} material={materials.woodDark}>
            <boxGeometry args={[1, 1, 1]} />
          </mesh>
        </group>
      ))}
    </group>
  )
}
