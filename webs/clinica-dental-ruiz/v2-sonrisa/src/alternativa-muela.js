// ALTERNATIVA 1 del protagonista (para la puerta 1): una muela estilizada con sus capas — esmalte translúcido,
// dentina, pulpa y dos raíces. Su «cambio»: el esmalte se vuelve transparente y se ve el interior (cada capa = un
// tratamiento: estética/blanqueamiento, conservadora, endodoncia, periodoncia). Símbolo hecho con código.
import { torno, perfilSuave, material, ancla } from './motor/formas.js'
import { smooth } from './motor/util.js'

function muelaGeo(THREE, escala, H = 0.9, R = 0.42) {
  const base = [[0, 0.02], [R * 0.7, 0], [R * 0.86, H * 0.15], [R * 1.0, H * 0.45], [R * 0.98, H * 0.62], [R * 0.86, H * 0.82], [R * 0.55, H * 0.96], [R * 0.2, H * 0.9], [0, H * 0.86]]
  const geo = torno(THREE, perfilSuave(THREE, base.map(([r, y]) => [r * escala, y * escala]), 70), 128)
  const pos = geo.attributes.position, v = new THREE.Vector3()
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i)
    const a = Math.atan2(v.z, v.x), r = Math.hypot(v.x, v.z), arriba = smooth(H * 0.55 * escala, H * 0.95 * escala, v.y)
    const k = 1 + 0.08 * Math.cos(4 * a); v.x *= k; v.z *= k
    v.y += arriba * (0.07 * escala * (0.5 + 0.5 * Math.cos(4 * a + Math.PI / 4)) * smooth(0.05, 0.25, r) - 0.05 * escala * (1 - smooth(0, R * 0.35, r)))
    pos.setXYZ(i, v.x, v.y, v.z)
  }
  geo.computeVertexNormals()
  return geo
}

function raiz(THREE, largo, r) {
  return torno(THREE, perfilSuave(THREE, [[r, 0], [r * 0.95, -largo * 0.3], [r * 0.6, -largo * 0.8], [r * 0.2, -largo], [0, -largo - 0.01]], 40), 48)
}

export function construir(THREE, renderer, cfg) {
  const grupo = new THREE.Group(), pieza = new THREE.Group(); grupo.add(pieza); pieza.position.y = 0.2
  const dentinaMat = material(THREE, 'satinado', '#efd9b8', { roughness: 0.5 })
  const pulpaMat = material(THREE, 'satinado', '#d9737f', { roughness: 0.45, emissive: new THREE.Color('#d9737f'), emissiveIntensity: 0.1 })
  const esmalteMat = material(THREE, 'ceramica', '#f6f3ee', { transparent: true, opacity: 1, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.1 })
  const dentina = new THREE.Mesh(muelaGeo(THREE, 0.86), dentinaMat); dentina.position.y = 0.04; pieza.add(dentina)
  const pulpa = new THREE.Mesh(muelaGeo(THREE, 0.42), pulpaMat); pulpa.position.y = 0.18; pieza.add(pulpa)
  const esmalte = new THREE.Mesh(muelaGeo(THREE, 1), esmalteMat); esmalte.renderOrder = 3; pieza.add(esmalte)
  for (const [x, inc] of [[-0.18, 0.12], [0.18, -0.12]]) {
    const r = new THREE.Mesh(raiz(THREE, 0.95, 0.15), dentinaMat); r.position.set(x, 0.05, 0); r.rotation.z = inc; pieza.add(r)
    const c = new THREE.Mesh(raiz(THREE, 0.88, 0.045), pulpaMat); c.position.set(x, 0.08, 0); c.rotation.z = inc; c.renderOrder = 1; pieza.add(c)
  }
  const partes = { esmalte: ancla(THREE, pieza, 'esmalte', [0, 0.75, 0.4]), pulpa: ancla(THREE, pieza, 'pulpa', [0, 0.35, 0.2]), raiz: ancla(THREE, pieza, 'raiz', [0.2, -0.5, 0.15]) }
  return {
    grupo, partes, alto: 2.1,
    setProgreso(p, color) {
      const k = smooth(0.2, 0.8, p)
      esmalteMat.opacity = 1 - 0.82 * k; esmalteMat.depthWrite = k < 0.5
      pulpaMat.emissiveIntensity = 0.1 + 0.5 * k
    },
  }
}
