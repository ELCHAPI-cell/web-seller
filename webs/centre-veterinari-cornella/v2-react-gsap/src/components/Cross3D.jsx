// Cruz verde en 3D (React Three Fiber) — aprendizaje 013: UN SOLO volumen con bordes suaves, material mate o
// satinado con los verdes del logo, luz suave de estudio y sin rayas.
// La forma es una interpretación del logo de la clínica (JPG de 500 × 80 px en
// veterinario.es/wp-content/uploads/2015/03/cabecera-mailing.jpg) → [PENDIENTE CLIENTE: logo en vector].
// Este archivo se carga aparte (import dinámico) y solo en escritorio: el móvil y la versión ligera nunca lo descargan.
import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'
import { cruz } from '../motion.js'

const LIMA = '#b5d334' // uniformes del equipo: luz del brazo activo

// Acabado elegido por Joan el 29/11/2026 entre dos propuestas (aprendizaje 013): B · Satinado.
// (La A, «Cerámica mate», era el verde exacto del logo #84b448 sin brillo; ver qa/propuestas-cruz-3d.webp.)
// Verde del logo algo más profundo, con una capa satinada que da un reflejo suave y ancho.
const satinado = () => new THREE.MeshPhysicalMaterial({
  color: '#5d8a2f', roughness: 0.34, metalness: 0, clearcoat: 0.8, clearcoatRoughness: 0.28,
  sheen: 0.6, sheenColor: new THREE.Color(LIMA), sheenRoughness: 0.5,
})
const ENV = 1.0, LUZ = 0.75

// Contorno de la cruz con TODAS las esquinas redondeadas (también las interiores): un solo volumen.
function cruzShape(w = 0.5, L = 1.5, rOut = 0.24, rIn = 0.2) {
  const V = [
    [w, -L, rOut], [w, -w, rIn], [L, -w, rOut], [L, w, rOut], [w, w, rIn], [w, L, rOut],
    [-w, L, rOut], [-w, w, rIn], [-L, w, rOut], [-L, -w, rOut], [-w, -w, rIn], [-w, -L, rOut],
  ]
  const n = V.length
  const pt = (i, j, r) => {
    const [x, y] = V[i], [x2, y2] = V[j]
    const d = Math.hypot(x2 - x, y2 - y)
    return [x + ((x2 - x) / d) * r, y + ((y2 - y) / d) * r]
  }
  const s = new THREE.Shape()
  for (let i = 0; i < n; i++) {
    const r = V[i][2]
    const a = pt(i, (i - 1 + n) % n, r)
    const b = pt(i, (i + 1) % n, r)
    if (i === 0) s.moveTo(a[0], a[1]); else s.lineTo(a[0], a[1])
    s.quadraticCurveTo(V[i][0], V[i][1], b[0], b[1])
  }
  s.closePath()
  return s
}

function cruzGeometry() {
  const g = new THREE.ExtrudeGeometry(cruzShape(), {
    depth: 0.42, bevelEnabled: true, bevelThickness: 0.17, bevelSize: 0.14, bevelSegments: 14, curveSegments: 20,
  })
  // Normales suaves: se fusionan los vértices repetidos para que no se vean facetas.
  g.deleteAttribute('normal'); g.deleteAttribute('uv')
  const m = mergeVertices(g, 1e-4)
  m.computeVertexNormals()
  m.center()
  return m
}

// Luz de estudio: reflejos suaves de una "sala" neutra, sin imagen externa (todo se genera en el navegador).
function Estudio({ intensidad }) {
  const { gl, scene } = useThree()
  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl)
    const env = pm.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = env
    scene.environmentIntensity = intensidad
    return () => { scene.environment = null; env.dispose(); pm.dispose() }
  }, [gl, scene, intensidad])
  return null
}

// Brazo pulsado → área. El brazo que apunta a la izquierda es el área activa; girando 90° en sentido
// antihorario llega la siguiente, así que la siguiente está arriba, la otra a la derecha y la última abajo.
function areaDesdePunto(x, y) {
  const ang = (Math.atan2(y, x) * 180) / Math.PI
  const pasos = ((Math.round((180 - ang) / 90) % 4) + 4) % 4
  return (Math.max(0, cruz.activa) + pasos) % 4
}

function Cruz() {
  const group = useRef()
  const luz = useRef()
  const geo = useMemo(cruzGeometry, [])
  const mat = useMemo(satinado, [])
  const t0 = useRef(0)

  useFrame((state, dt) => {
    const g = group.current
    if (!g) return
    t0.current += dt
    const { abierto, giro, activa, zoom, arrastre } = cruz
    // Al soltar, la cruz vuelve sola a su sitio.
    if (!arrastre.activo) { arrastre.x = THREE.MathUtils.damp(arrastre.x, 0, 2.6, dt); arrastre.y = THREE.MathUtils.damp(arrastre.y, 0, 2.6, dt) }
    // giro: 0..3 a lo largo de las áreas → la cruz gira 90° por área y apunta el brazo activo hacia el texto (izquierda).
    const targetZ = abierto > 0.01 ? THREE.MathUtils.degToRad(giro * 90) : Math.sin(t0.current * 0.4) * 0.08
    g.rotation.z = THREE.MathUtils.damp(g.rotation.z, targetZ, 5, dt)
    const px = state.pointer.x, py = state.pointer.y
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -0.32 + py * 0.14 + abierto * 0.12 + zoom * 1.25 + arrastre.y + Math.sin(t0.current * 0.6) * 0.03, 4, dt)
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, 0.42 + px * 0.2 - abierto * 0.12 + arrastre.x, 4, dt)
    g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, 1.06 - abierto * 0.08, 4, dt))
    // Transición a la franja de cifras: la cámara se acerca a la cruz (se desvanece antes de salirse del lienzo).
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, 8.4 - zoom * 4.6, 6, dt)
    // Brazo activo: una luz lima suave desde la izquierda (hacia donde apunta el brazo del área).
    if (luz.current) luz.current.intensity = THREE.MathUtils.damp(luz.current.intensity, activa >= 0 ? 9 : 0, 4, dt)
  })

  const pulsar = (e) => {
    if (e.delta > 6) return // ha sido un arrastre, no un clic
    e.stopPropagation()
    cruz.elegir?.(areaDesdePunto(e.point.x, e.point.y))
  }

  return (
    <>
      <pointLight ref={luz} position={[-3.2, 0, 1.6]} intensity={0} distance={7} decay={1.4} color={LIMA} />
      <group ref={group}>
        <mesh geometry={geo} material={mat} onClick={pulsar}
          onPointerOver={() => { document.body.style.cursor = 'pointer' }}
          onPointerOut={() => { document.body.style.cursor = '' }} />
      </group>
    </>
  )
}

export default function Cross3D() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 8.4], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power', toneMapping: THREE.NeutralToneMapping }}
      aria-hidden="true"
    >
      <Estudio intensidad={ENV} />
      {/* Luz suave de estudio: una principal grande arriba a la izquierda, relleno cálido y contraluz tenue. */}
      <hemisphereLight args={['#f6f4ec', '#1f3a2e', 0.45 * LUZ]} />
      <directionalLight position={[-3, 5, 6]} intensity={1.35 * LUZ} color="#fffaf0" />
      <directionalLight position={[4, -2, 3]} intensity={0.3 * LUZ} color="#e8f0d8" />
      <directionalLight position={[2, 3, -5]} intensity={1.1} color={LIMA} />
      <Cruz />
    </Canvas>
  )
}
