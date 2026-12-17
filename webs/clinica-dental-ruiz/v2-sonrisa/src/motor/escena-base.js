/*
 * KIT WEB SELLER · escena-base.js — la escena 3D común (sale de LowCort lc-escena.js, sin el despertador)
 * ------------------------------------------------------------------------------------------------------
 * No sabe nada del negocio: el protagonista lo construye cada web con `construir(THREE, renderer, cfg)` desde
 * su protagonista-config.js. Esta escena pone lo que todas necesitan igual:
 *   - render con luz suave (entorno de estudio + hemisférica + relleno + contraluz), brillo (bloom) opcional;
 *   - cámara por «pose»: { cx, cy, alto, yaw, elev, fy } → dónde está el objeto en pantalla (0–1), qué parte
 *     del alto de pantalla ocupa, giro, altura de la cámara (grados) y a qué altura mira. El objeto NO se mueve:
 *     se desplaza el encuadre (setViewOffset), así las poses valen igual en móvil y escritorio;
 *   - `progreso` 0→1 (la historia de la web): cambia el color de la luz (cfg.luz.colores), la intensidad,
 *     el fondo y las partículas; el protagonista recibe el mismo valor (setProgreso) para su «cambio»;
 *   - partículas suaves que se levantan con el progreso (calidad ajustable en marcha);
 *   - seguir el cursor (máx. 12°), balanceo lento en reposo, giro extra por arrastre (visor);
 *   - proyecta(parte) → posición en pantalla de una parte (para etiquetas y líneas), cargarGLB(url);
 *   - medida de rendimiento (msPorFotograma) para la calidad adaptable del director.
 */
import * as THREE_NS from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'

import { clamp, smooth, CLAVES } from './util.js'
export { clamp, smooth, CLAVES }

/** Color en un degradado [[0,'#..'],[0.5,'#..'],[1,'#..']] */
export function colorEn(paradas, p, out = new THREE_NS.Color()) {
  p = clamp(p)
  for (let i = 1; i < paradas.length; i++) {
    if (p <= paradas[i][0]) {
      const t = (p - paradas[i - 1][0]) / Math.max(1e-6, paradas[i][0] - paradas[i - 1][0])
      return out.set(paradas[i - 1][1]).lerp(new THREE_NS.Color(paradas[i][1]), t)
    }
  }
  return out.set(paradas[paradas.length - 1][1])
}

/* ---------- partículas (polvo de luz) ---------- */
const VERT = /* glsl */`
  attribute float aSeed; attribute float aSize;
  uniform float uP, uT, uSize, uAlto;
  varying float vA;
  void main() {
    vec3 p = position;
    float sube = smoothstep(aSeed * 0.6, aSeed * 0.6 + 0.4, uP);
    p.y += sube * (0.6 + aSeed * uAlto) + sin(uT * 0.35 + aSeed * 40.0) * 0.04;
    p.x += sin(uT * 0.21 + aSeed * 17.0) * 0.06 * (0.3 + sube);
    p.z += cos(uT * 0.18 + aSeed * 23.0) * 0.06 * (0.3 + sube);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(uSize * aSize / -mv.z, 0.0, 6.0);
    vA = (0.25 + 0.75 * sube) * (0.5 + 0.5 * sin(uT * 0.9 + aSeed * 60.0));
  }`
const FRAG = /* glsl */`
  uniform vec3 uColor; uniform float uI;
  varying float vA;
  void main() {
    vec2 c = gl_PointCoord - 0.5; float d = dot(c, c);
    if (d > 0.25) discard;
    gl_FragColor = vec4(uColor, (1.0 - d * 4.0) * vA * uI);
  }`
function crearParticulas(THREE, n, radio, alto) {
  const pos = new Float32Array(n * 3), seed = new Float32Array(n), size = new Float32Array(n)
  for (let i = 0; i < n; i++) {
    const r = radio * (0.55 + Math.pow(Math.random(), 0.7) * 1.6), a = Math.random() * Math.PI * 2
    pos[i * 3] = Math.cos(a) * r
    pos[i * 3 + 1] = -alto * 0.5 + Math.random() * alto * 0.35
    pos[i * 3 + 2] = Math.sin(a) * r * 0.8
    seed[i] = Math.random(); size[i] = 0.6 + Math.random() * 0.9
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1))
  geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1))
  const u = { uP: { value: 0 }, uT: { value: 0 }, uSize: { value: 30 }, uAlto: { value: alto }, uI: { value: 0.45 }, uColor: { value: new THREE.Color('#ffffff') } }
  const mat = new THREE.ShaderMaterial({ uniforms: u, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })
  const puntos = new THREE.Points(geo, mat)
  puntos.frustumCulled = false
  return { puntos, u, destruir() { geo.dispose(); mat.dispose() } }
}

/**
 * crearEscena(canvas, opciones)
 *   construir(THREE, renderer, cfg) → { grupo, partes?: {nombre: Object3D}, setProgreso?(p, colorLuz), alto? }
 *   cfg: protagonista-config (cfg.alto = alto del objeto en unidades; cfg.luz.colores; cfg.fondo.colores)
 *   particulas, bloom, dpr, fondo (null = transparente), preservar (para capturas), balanceo
 */
export function crearEscena(canvas, opciones = {}) {
  const THREE = THREE_NS
  const cfg = opciones.cfg || {}
  const o = { particulas: 12000, bloom: true, balanceo: true, dpr: Math.min(window.devicePixelRatio || 1, 1.75), ...opciones }
  const transparente = o.fondo === null
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: transparente, preserveDrawingBuffer: !!o.preservar, powerPreference: 'high-performance' })
  renderer.setPixelRatio(o.dpr)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = cfg.exposicion ?? 1

  const scene = new THREE.Scene()
  const fondoCol = (cfg.fondo && cfg.fondo.colores) || [[0, '#101014'], [1, '#f1ede6']]
  if (!transparente) scene.background = colorEn(fondoCol, 0)
  const pmrem = new THREE.PMREMGenerator(renderer)
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environment = env
  scene.environmentIntensity = cfg.entorno ?? 0.35

  const prota = o.construir(THREE, renderer, cfg)
  const grupo = prota.grupo
  scene.add(grupo)
  const DH = prota.alto || cfg.alto || 1.6

  // Luz suave (aprendizaje 013): nada de focos duros. Relleno frontal, contraluz cálido y cielo/suelo.
  const L = cfg.luces || {}
  const k = L.intensidad ?? 1   // multiplicador general (cfg.luces.intensidad)
  const hemi = new THREE.HemisphereLight(L.cielo || 0xdfe6ef, L.suelo || 0x1a1714, 0.3 * k)
  const relleno = new THREE.DirectionalLight(L.relleno || 0xffffff, 0.75 * k); relleno.position.set(2.2, 2.4, 3.2)   // luz principal, de lado y arriba: da volumen
  const contra = new THREE.DirectionalLight(L.contra || 0xffe2c4, 1.2 * k); contra.position.set(-3, 4, -3)          // contorno
  const lateral = new THREE.DirectionalLight(L.lateral || 0xffffff, 0.18 * k); lateral.position.set(-4, 0.2, 1.5)  // relleno suave del lado en sombra
  scene.add(hemi, relleno, contra, lateral)

  let polvo = o.particulas > 0 ? crearParticulas(THREE, o.particulas, DH * 0.9, DH) : null
  if (polvo) scene.add(polvo.puntos)

  let composer = null, bloom = null, usarBloom = !!o.bloom
  function montaBloom() {
    if (composer) return
    composer = new EffectComposer(renderer)
    composer.addPass(new RenderPass(scene, camara))
    bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), cfg.brillo ?? 0.22, 0.5, 0.9)
    composer.addPass(bloom)
    composer.addPass(new OutputPass())
    composer.setSize(W, H)
  }

  /* ---------- cámara por pose ---------- */
  const camara = new THREE.PerspectiveCamera(28, 1, 0.05, 200)
  let W = 1, H = 1, dist = 6
  const actual = { cx: 0.5, cy: 0.5, alto: 0.42, yaw: 0, elev: 9, fy: 0 }
  const objetivo = { ...actual }
  const extra = { yaw: 0, pitch: 0, tYaw: 0, tPitch: 0 }   // giro por arrastre (visor)
  const raton = { yaw: 0, pitch: 0, tYaw: 0, tPitch: 0, ultimo: -1e9 }
  function aplicaCamara() {
    const span = 2 * Math.tan(THREE.MathUtils.degToRad(camara.fov / 2))
    dist = DH / (Math.max(0.05, actual.alto) * span)
    const el = THREE.MathUtils.degToRad(actual.elev)
    camara.position.set(0, actual.fy + dist * Math.sin(el), dist * Math.cos(el))
    camara.lookAt(0, actual.fy, 0)
    camara.setViewOffset(W, H, -(actual.cx - 0.5) * W, (0.5 - actual.cy) * H, W, H)
    camara.updateMatrixWorld()
  }

  /* ---------- progreso ---------- */
  let p = 0, pObj = 0
  const col = new THREE.Color(), tmp = new THREE.Color()
  const luzCol = (cfg.luz && cfg.luz.colores) || [[0, '#ffffff'], [1, '#ffffff']]
  function aplica(t) {
    colorEn(luzCol, p, col)
    contra.color.copy(col)
    hemi.intensity = (0.22 + 0.2 * p) * k
    if (!transparente) scene.background.copy(colorEn(fondoCol, p, tmp))
    if (prota.setProgreso) prota.setProgreso(p, col, t)
    let sway = 0
    if (o.balanceo && performance.now() - raton.ultimo > 4000) sway = Math.sin(t * 0.18) * THREE.MathUtils.degToRad(6)
    grupo.rotation.y = actual.yaw + raton.yaw + extra.yaw + sway
    grupo.rotation.x = raton.pitch + extra.pitch
    if (polvo) {
      const u = polvo.u
      u.uP.value = p; u.uT.value = t; u.uColor.value.copy(col)
      u.uSize.value = 26 * o.dpr * Math.min(1, H / 760)
    }
  }
  function render() { if (composer && usarBloom) composer.render(); else renderer.render(scene, camara) }

  /* ---------- bucle con medida de rendimiento ---------- */
  let raf = 0, activo = false, ultimoT = 0
  const tiempos = [], t0 = performance.now()
  function frame(now) {
    raf = requestAnimationFrame(frame)
    const dt = Math.min(0.1, (now - (ultimoT || now)) / 1000)
    if (ultimoT) { tiempos.push(now - ultimoT); if (tiempos.length > 90) tiempos.shift() }
    ultimoT = now
    const k = 1 - Math.exp(-dt * 4.2), kp = 1 - Math.exp(-dt * 9)
    for (const key of CLAVES) actual[key] += (objetivo[key] - actual[key]) * k
    p += (pObj - p) * kp; if (Math.abs(pObj - p) < 0.0004) p = pObj
    raton.yaw += (raton.tYaw - raton.yaw) * k; raton.pitch += (raton.tPitch - raton.pitch) * k
    extra.yaw += (extra.tYaw - extra.yaw) * Math.min(1, k * 2.5); extra.pitch += (extra.tPitch - extra.pitch) * Math.min(1, k * 2.5)
    aplicaCamara(); aplica((now - t0) / 1000); render()
  }

  const api = {
    THREE, scene, camara, renderer, grupo, partes: prota.partes || {},
    activo: false,
    setTamano(w, h) {
      W = Math.max(1, Math.round(w)); H = Math.max(1, Math.round(h))
      renderer.setSize(W, H, false); camara.aspect = W / H; camara.updateProjectionMatrix()
      if (composer) composer.setSize(W, H)
    },
    setCamara(v, inmediato) { for (const k of CLAVES) if (typeof v[k] === 'number') { objetivo[k] = v[k]; if (inmediato) actual[k] = v[k] } },
    setProgreso(v, inmediato) { pObj = clamp(v); if (inmediato) p = pObj },
    setRaton(x, y) { raton.tYaw = x * THREE.MathUtils.degToRad(12); raton.tPitch = y * THREE.MathUtils.degToRad(5); raton.ultimo = performance.now() },
    soltarRaton() { raton.tYaw = 0; raton.tPitch = 0 },
    setGiro(yaw, pitch = 0) { extra.tYaw = yaw; extra.tPitch = clamp(pitch, -0.6, 0.6); raton.ultimo = performance.now() },
    giro: () => ({ yaw: extra.tYaw, pitch: extra.tPitch }),
    setBalanceo(v) { o.balanceo = v },
    setCalidad(c = {}) {
      if (c.dpr) { o.dpr = c.dpr; renderer.setPixelRatio(c.dpr); if (composer) composer.setPixelRatio(c.dpr); renderer.setSize(W, H, false) }
      if (typeof c.particulas === 'number' && (!polvo || c.particulas !== o.particulas)) {
        o.particulas = c.particulas
        if (polvo) { scene.remove(polvo.puntos); polvo.destruir(); polvo = null }
        if (c.particulas > 0) { polvo = crearParticulas(THREE, c.particulas, DH * 0.9, DH); scene.add(polvo.puntos) }
      }
      if (typeof c.bloom === 'boolean') { usarBloom = c.bloom; if (c.bloom) montaBloom() }
    },
    calidad: () => ({ dpr: o.dpr, particulas: polvo ? o.particulas : 0, bloom: usarBloom }),
    msPorFotograma() { if (tiempos.length < 30) return 0; const s = [...tiempos].sort((a, b) => a - b); return s[Math.floor(s.length / 2)] },
    reiniciarMedida() { tiempos.length = 0; ultimoT = 0 },
    iniciar() { if (activo) return; activo = true; ultimoT = 0; raf = requestAnimationFrame(frame) },
    parar() { activo = false; cancelAnimationFrame(raf) },
    /** Pinta un fotograma ya, sin suavizado (para el render de imágenes). */
    renderAhora(t = 4.2) { for (const k of CLAVES) actual[k] = objetivo[k]; p = pObj; extra.yaw = extra.tYaw; extra.pitch = extra.tPitch; aplicaCamara(); aplica(t); render() },
    /** Posición en píxeles (del lienzo) de una parte del protagonista. */
    proyecta(nombre) {
      const o3 = (prota.partes || {})[nombre] || grupo
      const v = new THREE.Vector3(); o3.getWorldPosition(v)
      const n = new THREE.Vector3(0, 0, 1).transformDirection(o3.matrixWorld)
      const haciaCam = camara.position.clone().sub(v).normalize()
      v.project(camara)
      return { x: (v.x * 0.5 + 0.5) * W, y: (-v.y * 0.5 + 0.5) * H, visible: n.dot(haciaCam) > -0.1 }
    },
    /** Sustituye el protagonista hecho con código por un modelo real (GLB), con el mismo tamaño y poses. */
    async cargarGLB(url) {
      const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js')
      const g = await new GLTFLoader().loadAsync(url)
      const m = g.scene, caja = new THREE.Box3().setFromObject(m), tam = caja.getSize(new THREE.Vector3())
      m.scale.setScalar(DH / Math.max(1e-6, tam.y))
      const c2 = new THREE.Box3().setFromObject(m).getCenter(new THREE.Vector3()); m.position.sub(c2)
      grupo.clear(); grupo.add(m)
      return { materiales: [...new Set((() => { const l = []; m.traverse((x) => x.material && l.push(x.material.name)); return l })())] }
    },
    destruir() {
      api.parar()
      if (polvo) polvo.destruir()
      scene.traverse((x) => { if (x.geometry) x.geometry.dispose(); if (x.material) [].concat(x.material).forEach((mm) => { for (const k in mm) if (mm[k] && mm[k].isTexture) mm[k].dispose(); mm.dispose() }) })
      env.dispose(); pmrem.dispose(); if (composer) composer.dispose(); renderer.dispose()
    },
  }
  if (usarBloom) montaBloom()
  return api
}
