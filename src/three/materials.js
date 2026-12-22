import { useEffect, useMemo } from 'react'
import * as THREE from 'three'

function mulberry32(seed) {
  let value = seed
  return function random() {
    value |= 0
    value = (value + 0x6d2b79f5) | 0
    let t = Math.imul(value ^ (value >>> 15), 1 | value)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function useNoiseTexture({ size = 128, repeat = 2, contrast = 1, seed = 1 } = {}) {
  const texture = useMemo(() => {
    const random = mulberry32(seed)
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const context = canvas.getContext('2d')
    const data = context.createImageData(size, size)

    for (let index = 0; index < data.data.length; index += 4) {
      const value = Math.max(
        0,
        Math.min(255, 128 + (random() * 2 - 1) * 95 * contrast),
      )
      data.data[index] = value
      data.data[index + 1] = value
      data.data[index + 2] = value
      data.data[index + 3] = 255
    }

    context.putImageData(data, 0, 0)
    const nextTexture = new THREE.CanvasTexture(canvas)
    nextTexture.wrapS = THREE.RepeatWrapping
    nextTexture.wrapT = THREE.RepeatWrapping
    nextTexture.repeat.set(repeat, repeat)
    nextTexture.anisotropy = 4
    nextTexture.needsUpdate = true
    return nextTexture
  }, [size, repeat, contrast, seed])

  useEffect(() => () => texture.dispose(), [texture])

  return texture
}

export function useRadialTexture() {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 128
    canvas.height = 128
    const context = canvas.getContext('2d')
    const gradient = context.createRadialGradient(64, 64, 2, 64, 64, 62)
    gradient.addColorStop(0, 'rgba(255,255,255,0.85)')
    gradient.addColorStop(0.35, 'rgba(255,255,255,0.32)')
    gradient.addColorStop(1, 'rgba(255,255,255,0)')
    context.fillStyle = gradient
    context.fillRect(0, 0, 128, 128)
    const nextTexture = new THREE.CanvasTexture(canvas)
    nextTexture.colorSpace = THREE.SRGBColorSpace
    nextTexture.needsUpdate = true
    return nextTexture
  }, [])

  useEffect(() => () => texture.dispose(), [texture])

  return texture
}

function useCoffeeGradientTexture() {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 32
    canvas.height = 256
    const context = canvas.getContext('2d')
    const gradient = context.createLinearGradient(0, 0, 0, 256)
    gradient.addColorStop(0, '#f2e2c8')
    gradient.addColorStop(0.08, '#e6c8a4')
    gradient.addColorStop(0.28, '#d2a67a')
    gradient.addColorStop(0.56, '#a66b42')
    gradient.addColorStop(0.8, '#572b14')
    gradient.addColorStop(1, '#2a1107')
    context.fillStyle = gradient
    context.fillRect(0, 0, 32, 256)

    const nextTexture = new THREE.CanvasTexture(canvas)
    nextTexture.colorSpace = THREE.SRGBColorSpace
    nextTexture.wrapS = THREE.ClampToEdgeWrapping
    nextTexture.wrapT = THREE.ClampToEdgeWrapping
    nextTexture.needsUpdate = true
    return nextTexture
  }, [])

  useEffect(() => () => texture.dispose(), [texture])

  return texture
}

export function useFoodMaterials() {
  const riceBump = useNoiseTexture({ seed: 12, repeat: 3, contrast: 0.7 })
  const rendangBump = useNoiseTexture({ seed: 44, repeat: 2.4, contrast: 1.15 })
  const leafBump = useNoiseTexture({ seed: 20, repeat: 1.5, contrast: 0.45 })
  const coffeeGradient = useCoffeeGradientTexture()

  const materials = useMemo(() => {
    const ceramic = new THREE.MeshPhysicalMaterial({
      color: '#efe2ca',
      roughness: 0.38,
      metalness: 0.02,
      clearcoat: 0.45,
      clearcoatRoughness: 0.55,
      side: THREE.DoubleSide,
    })

    const ceramicWarm = new THREE.MeshPhysicalMaterial({
      color: '#d9c3a4',
      roughness: 0.48,
      clearcoat: 0.25,
      clearcoatRoughness: 0.7,
    })

    const terracotta = new THREE.MeshStandardMaterial({
      color: '#99482c',
      roughness: 0.56,
      metalness: 0.02,
    })

    const bowl = new THREE.MeshPhysicalMaterial({
      color: '#8f4227',
      roughness: 0.42,
      clearcoat: 0.3,
      side: THREE.DoubleSide,
    })

    const rice = new THREE.MeshStandardMaterial({
      color: '#f1e8d4',
      roughness: 0.82,
      bumpMap: riceBump,
      bumpScale: 0.018,
    })

    const rendang = new THREE.MeshPhysicalMaterial({
      color: '#401a0a',
      roughness: 0.5,
      metalness: 0.015,
      clearcoat: 0.16,
      clearcoatRoughness: 0.6,
      bumpMap: rendangBump,
      bumpScale: 0.07,
    })

    const rendangLight = new THREE.MeshPhysicalMaterial({
      color: '#58230d',
      roughness: 0.5,
      metalness: 0.015,
      clearcoat: 0.14,
      clearcoatRoughness: 0.62,
      bumpMap: rendangBump,
      bumpScale: 0.06,
    })

    const sauce = new THREE.MeshPhysicalMaterial({
      color: '#331306',
      roughness: 0.18,
      clearcoat: 0.75,
      clearcoatRoughness: 0.25,
    })

    const leaf = new THREE.MeshStandardMaterial({
      color: '#4b6531',
      roughness: 0.62,
      side: THREE.DoubleSide,
      bumpMap: leafBump,
      bumpScale: 0.012,
    })

    const leafLight = new THREE.MeshStandardMaterial({
      color: '#71884a',
      roughness: 0.66,
      side: THREE.DoubleSide,
    })

    const limeRind = new THREE.MeshStandardMaterial({
      color: '#758336',
      roughness: 0.5,
    })

    const limeFlesh = new THREE.MeshStandardMaterial({
      color: '#d8d4a5',
      roughness: 0.62,
    })

    const chili = new THREE.MeshPhysicalMaterial({
      color: '#a8321c',
      roughness: 0.34,
      clearcoat: 0.35,
      clearcoatRoughness: 0.35,
      side: THREE.DoubleSide,
    })

    const stem = new THREE.MeshStandardMaterial({
      color: '#5b6d36',
      roughness: 0.7,
    })

    const wood = new THREE.MeshStandardMaterial({
      color: '#7b5233',
      roughness: 0.68,
    })

    const woodDark = new THREE.MeshStandardMaterial({
      color: '#5d3b23',
      roughness: 0.72,
    })

    const peanut = new THREE.MeshPhysicalMaterial({
      color: '#a9692f',
      roughness: 0.3,
      clearcoat: 0.45,
      clearcoatRoughness: 0.35,
    })

    const chicken = new THREE.MeshPhysicalMaterial({
      color: '#8f4717',
      roughness: 0.45,
      clearcoat: 0.24,
      clearcoatRoughness: 0.5,
    })

    const chickenChar = new THREE.MeshPhysicalMaterial({
      color: '#4a2110',
      roughness: 0.5,
      clearcoat: 0.18,
      clearcoatRoughness: 0.55,
    })

    const starAnise = new THREE.MeshStandardMaterial({
      color: '#533019',
      roughness: 0.52,
    })

    const peppercorn = new THREE.MeshStandardMaterial({
      color: '#27170e',
      roughness: 0.35,
    })

    const glass = new THREE.MeshPhysicalMaterial({
      color: '#fff8e9',
      transparent: true,
      opacity: 0.26,
      roughness: 0.03,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.03,
      side: THREE.DoubleSide,
      depthWrite: false,
    })

    const coffee = new THREE.MeshPhysicalMaterial({
      color: '#2a1006',
      roughness: 0.22,
      clearcoat: 0.45,
      clearcoatRoughness: 0.25,
    })

    const milk = new THREE.MeshPhysicalMaterial({
      color: '#d5ad83',
      roughness: 0.4,
      clearcoat: 0.12,
    })

    const coffeeDrink = new THREE.MeshPhysicalMaterial({
      map: coffeeGradient,
      roughness: 0.38,
      clearcoat: 0.16,
      clearcoatRoughness: 0.5,
    })

    const foam = new THREE.MeshStandardMaterial({
      color: '#ead6b8',
      roughness: 0.6,
    })

    const ice = new THREE.MeshPhysicalMaterial({
      color: '#e9f1ec',
      transparent: true,
      opacity: 0.48,
      roughness: 0.12,
      metalness: 0.02,
      clearcoat: 0.8,
      clearcoatRoughness: 0.2,
      depthWrite: false,
    })

    const saucer = new THREE.MeshPhysicalMaterial({
      color: '#dfcfb6',
      roughness: 0.44,
      clearcoat: 0.3,
    })

    return {
      ceramic,
      ceramicWarm,
      terracotta,
      bowl,
      rice,
      rendang,
      rendangLight,
      sauce,
      leaf,
      leafLight,
      limeRind,
      limeFlesh,
      chili,
      stem,
      wood,
      woodDark,
      peanut,
      chicken,
      chickenChar,
      starAnise,
      peppercorn,
      glass,
      coffee,
      milk,
      coffeeDrink,
      foam,
      ice,
      saucer,
    }
  }, [riceBump, rendangBump, leafBump, coffeeGradient])

  useEffect(
    () => () => {
      Object.values(materials).forEach((material) => material.dispose())
    },
    [materials],
  )

  return materials
}
