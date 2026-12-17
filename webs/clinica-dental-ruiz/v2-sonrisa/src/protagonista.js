// LA SONRISA hecha con código desde protagonista-config.js: arcada superior e inferior con 14 dientes cada una
// (incisivos, caninos, premolares y molares con su forma), esmalte cerámico con un leve degradado del cuello al
// borde, y una encía translúcida fina. setProgreso(p): 0 = dientes girados, separados y amarillentos, boca abierta
// → 1 = alineados desde el centro hacia los lados, blancos y en mordida.
import { torno, perfilSuave, material, ancla } from './motor/formas.js'
import { clamp, smooth } from './motor/util.js'

// perfiles unitarios (radio, altura) de la corona, del cuello (y=0) al borde (y=1)
const PERFIL = {
  incisivo: [[0, 0], [0.72, 0], [0.9, 0.14], [1, 0.42], [1, 0.78], [0.9, 0.95], [0.55, 1], [0, 1]],
  canino: [[0, 0], [0.74, 0], [0.94, 0.2], [1, 0.5], [0.82, 0.8], [0.38, 0.97], [0, 1.02]],
  premolar: [[0, 0], [0.75, 0], [0.92, 0.2], [1, 0.5], [0.95, 0.75], [0.7, 0.93], [0.3, 0.9], [0, 0.86]],
  molar: [[0, 0], [0.78, 0], [0.94, 0.18], [1, 0.48], [0.97, 0.72], [0.74, 0.93], [0.3, 0.9], [0, 0.85]],
}
const CUSPIDES = { premolar: 2, molar: 4 }

function corona(THREE, tipo, w, h, d, cfg) {
  const geo = torno(THREE, perfilSuave(THREE, PERFIL[tipo], 40), 48)
  const pos = geo.attributes.position, v = new THREE.Vector3(), col = [], c = new THREE.Color()
  const cuello = new THREE.Color(cfg.color.cuello), cuerpo = new THREE.Color('#ffffff'), borde = new THREE.Color(cfg.color.borde)
  const nc = CUSPIDES[tipo] || 0
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i)
    const a = Math.atan2(v.z, v.x), r = Math.hypot(v.x, v.z), y = v.y
    if (nc) v.y += smooth(0.6, 0.95, y) * smooth(0.15, 0.5, r) * 0.07 * (0.5 + 0.5 * Math.cos(nc * a + (nc === 2 ? 0 : Math.PI / 4)))
    if (tipo === 'incisivo') v.z *= 1 - 0.25 * smooth(0.5, 1, y)            // se afina hacia el borde (filo)
    // cara frontal (z>0) algo más plana; dorso cóncavo en incisivos
    if (v.z < 0 && tipo !== 'molar') v.z *= 0.85
    pos.setXYZ(i, v.x * w / 2, v.y * h, v.z * d / 2)
    c.copy(cuello).lerp(cuerpo, smooth(0, 0.45, y)).lerp(borde, smooth(0.8, 1, y) * (tipo === 'molar' ? 0.3 : 1))
    col.push(c.r, c.g, c.b)
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3))
  geo.computeVertexNormals()
  return geo
}

// arcada: media elipse; devuelve posición y normal (hacia fuera) para una distancia s a lo largo desde el centro
function arcada(A, B) {
  const N = 400, th = [], L = [0]
  for (let i = 0; i <= N; i++) th.push((i / N) * Math.PI * 0.62)
  for (let i = 1; i <= N; i++) L.push(L[i - 1] + Math.hypot(A * (Math.sin(th[i]) - Math.sin(th[i - 1])), B * (Math.cos(th[i]) - Math.cos(th[i - 1]))))
  return (s) => {
    let i = L.findIndex((x) => x >= Math.abs(s)); if (i < 0) i = N
    const t = th[i] * Math.sign(s || 1)
    const n = { x: Math.sin(t) / A, z: Math.cos(t) / B }, k = Math.hypot(n.x, n.z)
    return { x: A * Math.sin(t), z: B * Math.cos(t) - B * 0.55, nx: n.x / k, nz: n.z / k }
  }
}

const azar = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return (x - Math.floor(x)) * 2 - 1 }

export function construir(THREE, renderer, cfg) {
  const grupo = new THREE.Group(), boca = new THREE.Group(); grupo.add(boca)
  const S = cfg.escala, D = cfg.desorden, antes = new THREE.Color(cfg.color.antes), despues = new THREE.Color(cfg.color.despues)
  const dientes = []
  const arcos = []
  for (const [lado, lista, sup] of [['superior', cfg.superior, 1], ['inferior', cfg.inferior, -1]]) {
    const arco = new THREE.Group(); boca.add(arco); arcos.push({ arco, sup })
    const f = arcada(cfg.arco.ancho + (sup > 0 ? cfg.arco.resaltoSuperior : 0), cfg.arco.fondo + (sup > 0 ? cfg.arco.resaltoSuperior : 0))
    for (const signo of [1, -1]) {
      let s = 0
      lista.forEach(([tipo, w, h, d], i) => {
        const centro = s + (w * S) / 2; s += w * S + 0.004
        const p = f(signo * centro)
        const mat = material(THREE, 'ceramica', cfg.color.despues, { vertexColors: true, roughness: 0.24, clearcoat: 1, clearcoatRoughness: 0.12, sheen: 0.25, sheenColor: new THREE.Color('#fff3e6') })
        const m = new THREE.Mesh(corona(THREE, tipo, w * S, h * S, d * S, cfg), mat)
        m.rotation.z = sup > 0 ? Math.PI : 0                      // los de arriba cuelgan
        m.position.y = sup * h * S                               // el borde de cada diente queda en y≈0 (mordida)
        const piv = new THREE.Group(); piv.add(m)
        piv.position.set(p.x, sup > 0 ? -0.015 : 0, p.z)   // la superior monta un poco sobre la inferior
        piv.rotation.y = Math.atan2(p.nx, p.nz)
        arco.add(piv)
        const id = (sup > 0 ? 0 : 50) + i * 2 + (signo > 0 ? 0 : 1)
        dientes.push({ piv, m, mat, i, base: { x: p.x, z: p.z, ry: piv.rotation.y }, nx: p.nx, nz: p.nz, sup,
          r: [azar(id), azar(id + 0.3), azar(id + 0.7), azar(id + 0.9)] })
      })
    }
    if (cfg.encia.visible) {
      const pts = []
      for (let k = -60; k <= 60; k++) { const p = f((k / 60) * (s0(lista, S))); pts.push(new THREE.Vector3(p.x - p.nx * 0.025, 0, p.z - p.nz * 0.025)) }
      const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, cfg.encia.grosor, 16, false)
      geo.scale(1, 1.25, 0.8)
      const gm = new THREE.Mesh(geo, material(THREE, 'satinado', cfg.encia.color, { transparent: true, opacity: cfg.encia.opacidad, depthWrite: false, roughness: 0.4, clearcoat: 0.5 }))
      gm.renderOrder = 2; gm.position.y = sup * 0.2; arco.add(gm)
      for (const q of [pts[0], pts[pts.length - 1]]) {         // extremos redondeados (sin corte del tubo)
        const tapa = new THREE.Mesh(new THREE.SphereGeometry(cfg.encia.grosor, 24, 16), gm.material)
        tapa.scale.set(1, 1.25, 0.8); tapa.position.copy(q); tapa.position.y = gm.position.y; tapa.renderOrder = 2; arco.add(tapa)
      }
    }
  }
  function s0(lista, S) { return lista.reduce((a, [, w]) => a + w * S + 0.004, 0) - 0.01 }

  const partes = {}
  for (const [n, p] of Object.entries(cfg.partes)) partes[n] = ancla(THREE, boca, n, p)
  return {
    grupo, partes, alto: cfg.alto,
    setProgreso(p, color) {
      const cierre = smooth(0.5, 0.95, p)
      for (const { arco, sup } of arcos) arco.position.y = sup * (D.apertura * (1 - cierre) + 0.004)
      for (const t of dientes) {
        // se ordena del centro hacia atrás: los incisivos primero
        const k = smooth(0.04 + t.i * 0.055, 0.42 + t.i * 0.055, p), q = 1 - k
        t.piv.position.set(t.base.x + t.nx * D.salida * t.r[0] * q, (t.sup > 0 ? -0.015 : 0) + D.altura * t.r[1] * q, t.base.z + t.nz * D.salida * t.r[0] * q)
        t.piv.rotation.set(0, t.base.ry + D.giro * t.r[2] * q, D.inclinacion * t.r[3] * q)
        const b = smooth(0.3 + t.i * 0.04, 0.75 + t.i * 0.03, p)
        t.mat.color.copy(antes).lerp(despues, b)
        t.mat.emissive?.copy(color); if (t.mat.emissive) t.mat.emissiveIntensity = 0.02 * smooth(0.9, 1, p)
      }
    },
  }
}
