// Cruz verde en 3D (React Three Fiber). INTERPRETACIÓN del logo de la clínica hecha a partir de un JPG de
// 500 × 80 px (veterinario.es/wp-content/uploads/2015/03/cabecera-mailing.jpg): cruz verde con rayas claras.
// Pendiente de ajustar cuando el cliente dé el logo en vector. Este archivo se carga aparte (import dinámico)
// y solo en escritorio: el móvil y la versión ligera nunca lo descargan.
import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { cruz } from '../motion.js'

const VERDE = '#84b448' // verde del logo (medido en el JPG)
const VERDE_LADO = '#5d8a2f'
const LIMA = '#b5d334' // uniformes: brazo activo
const BOTELLA = '#1f3a2e'

function squareShape(s = 1, r = 0.12) {
  const h = s / 2
  const p = new THREE.Shape()
  p.moveTo(-h + r, -h)
  p.lineTo(h - r, -h); p.quadraticCurveTo(h, -h, h, -h + r)
  p.lineTo(h, h - r); p.quadraticCurveTo(h, h, h - r, h)
  p.lineTo(-h + r, h); p.quadraticCurveTo(-h, h, -h, h - r)
  p.lineTo(-h, -h + r); p.quadraticCurveTo(-h, -h, -h + r, -h)
  return p
}

function stripes() {
  const c = document.createElement('canvas')
  c.width = 8; c.height = 64
  const g = c.getContext('2d')
  g.fillStyle = VERDE; g.fillRect(0, 0, 8, 64)
  g.fillStyle = 'rgba(255,255,255,0.28)'
  for (let y = 0; y < 64; y += 16) g.fillRect(0, y, 8, 6)
  const t = new THREE.CanvasTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(1, 1.6)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

// Brazos: 0 arriba, 1 derecha, 2 abajo, 3 izquierda (mismo orden que AREAS en data.js)
const DIRS = [[0, 1], [1, 0], [0, -1], [-1, 0]]

function Cruz() {
  const group = useRef()
  const arms = useRef([])
  const geo = useMemo(() => new THREE.ExtrudeGeometry(squareShape(1.02, 0.1), { depth: 0.55, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.06, bevelSegments: 4, curveSegments: 6 }), [])
  const tex = useMemo(stripes, [])
  const mats = useMemo(() => {
    const cap = () => new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45, metalness: 0.05, emissive: new THREE.Color(LIMA), emissiveIntensity: 0 })
    const side = () => new THREE.MeshStandardMaterial({ color: VERDE_LADO, roughness: 0.6, emissive: new THREE.Color(LIMA), emissiveIntensity: 0 })
    return [0, 1, 2, 3, 4].map(() => [cap(), side()])
  }, [tex])
  const t0 = useRef(0)

  useFrame((state, dt) => {
    const g = group.current
    if (!g) return
    t0.current += dt
    const { abierto, giro, activa } = cruz
    // giro: 0..1 por área → la cruz gira 90° por área para apuntar el brazo activo hacia el texto (izquierda)
    const targetZ = abierto > 0.01 ? THREE.MathUtils.degToRad(90 + giro * 90) : Math.sin(t0.current * 0.4) * 0.12
    g.rotation.z = THREE.MathUtils.damp(g.rotation.z, targetZ, 5, dt)
    const px = state.pointer.x, py = state.pointer.y
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -0.35 + py * 0.12 + Math.sin(t0.current * 0.6) * 0.04, 3, dt)
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, 0.45 + px * 0.18, 3, dt)
    arms.current.forEach((m, i) => {
      if (!m) return
      const d = 1.05 + abierto * 0.32
      m.position.x = THREE.MathUtils.damp(m.position.x, DIRS[i][0] * d, 6, dt)
      m.position.y = THREE.MathUtils.damp(m.position.y, DIRS[i][1] * d, 6, dt)
      const on = i === activa ? 1 : 0
      m.material.forEach((mt) => { mt.emissiveIntensity = THREE.MathUtils.damp(mt.emissiveIntensity, on * 0.55, 6, dt) })
      m.scale.setScalar(THREE.MathUtils.damp(m.scale.x, 1 + on * 0.06, 6, dt))
    })
  })

  return (
    <group ref={group} scale={1.15}>
      <mesh geometry={geo} material={mats[4]} position={[0, 0, -0.3]} />
      {DIRS.map((d, i) => (
        <mesh key={i} ref={(el) => (arms.current[i] = el)} geometry={geo} material={mats[i]} position={[d[0] * 1.05, d[1] * 1.05, -0.3]} />
      ))}
    </group>
  )
}

export default function Cross3D() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7.2], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 6]} intensity={2.1} />
      <directionalLight position={[-5, -2, 3]} intensity={0.6} color={LIMA} />
      <pointLight position={[0, 0, -4]} intensity={6} color={BOTELLA} />
      <Cruz />
    </Canvas>
  )
}
