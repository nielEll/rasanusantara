import * as THREE from 'three'

/**
 * A low-poly organic base mesh for food pieces. The deterministic vertex
 * offsets break up the perfect sphere silhouette without changing topology.
 */
export function createOrganicGeometry({
  widthSegments = 12,
  heightSegments = 9,
  amount = 0.1,
} = {}) {
  const geometry = new THREE.SphereGeometry(1, widthSegments, heightSegments)
  const positions = geometry.attributes.position
  const vertex = new THREE.Vector3()

  for (let index = 0; index < positions.count; index += 1) {
    vertex.fromBufferAttribute(positions, index)
    const ripple =
      Math.sin(vertex.x * 4.1 + vertex.y * 2.7 + 1.4) * 0.55 +
      Math.sin(vertex.z * 3.6 - vertex.y * 3.2 + 2.1) * 0.45
    vertex.multiplyScalar(1 + ripple * amount)
    positions.setXYZ(index, vertex.x, vertex.y, vertex.z)
  }

  geometry.computeVertexNormals()
  return geometry
}
