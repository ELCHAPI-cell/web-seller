// PIEZA DE APOYO (decisión de Joan 17/12: no es protagonista; va en la sección «Implantes»).
// Implante dental hecho con código desde implante-config.js: tornillo de titanio con rosca helicoidal, pilar,
// corona de cerámica con cúspides y un bloque de encía translúcido (corte, como una maqueta de consulta).
// setProgreso(p): 0 = piezas separadas en el aire → 1 = implante montado y la encía iluminada.
import { torno, perfilSuave, material, ancla, extruir } from './motor/formas.js'
import { clamp, smooth } from './motor/util.js'
import implante from './implante-config.js'

function tornillo(THREE, c) {
  const g = new THREE.Group()
  const L = c.largo, rA = c.radioArriba, rP = c.radioPunta
  const radio = (t) => rA + (rP - rA) * Math.pow(t, 1.3)   // t: 0 arriba → 1 punta
  // núcleo: cilindro que se estrecha, con punta redondeada y cuello pulido arriba
  const perfil = [[0, -L - 0.02], [rP * 0.55, -L], [rP * 0.92, -L + 0.06]]
  for (let i = 1; i <= 10; i++) { const t = 1 - i / 10; perfil.push([radio(t) - c.profRosca * 0.6, -t * L]) }
  perfil.push([rA * 0.98, 0.0], [rA * 0.9, 0.02], [0, 0.02])
  const mat = material(THREE, 'metal', c.color, { roughness: c.rugosidad })
  g.add(new THREE.Mesh(torno(THREE, perfilSuave(THREE, perfil, 90), 96), mat))
  // rosca: hélice (al girar, la rosca «avanza» como un tornillo de verdad)
  class Helice extends THREE.Curve {
    getPoint(u, out = new THREE.Vector3()) {
      const t = 0.08 + u * 0.84, a = u * Math.PI * 2 * c.roscas, r = radio(t) - c.profRosca * 0.3
      return out.set(Math.cos(a) * r, -t * L, Math.sin(a) * r)
    }
  }
  const rosca = new THREE.Mesh(new THREE.TubeGeometry(new Helice(), c.roscas * 48, c.profRosca, 10, false), mat)
  g.add(rosca)
  return g
}

function pilar(THREE, c) {
  const p = c.pilar
  const perfil = perfilSuave(THREE, [[0, 0], [p.radioBase, 0], [p.radioBase * 0.98, 0.05], [p.radioArriba * 1.05, p.alto * 0.8], [p.radioArriba * 0.8, p.alto], [0, p.alto + 0.01]], 40)
  return new THREE.Mesh(torno(THREE, perfil, 6 * 12), material(THREE, 'metal', p.color, { roughness: p.rugosidad }))
}

function corona(THREE, c) {
  const k = c.corona, H = k.alto, R = k.radio
  const base = [[0, 0.02], [R * 0.62, 0], [R * 0.78, H * 0.12], [R * 0.98, H * 0.42], [R, H * 0.6], [R * 0.9, H * 0.82], [R * 0.6, H * 0.95], [R * 0.25, H * 0.9], [0, H * 0.86]]
  const geo = torno(THREE, perfilSuave(THREE, base, 70), 128)
  // cúspides y forma de muela: el borde superior sube en 4 bultos, el centro baja (surco) y la planta es algo cuadrada
  const pos = geo.attributes.position, v = new THREE.Vector3()
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i)
    const a = Math.atan2(v.z, v.x), r = Math.hypot(v.x, v.z), arriba = smooth(H * 0.55, H * 0.95, v.y)
    const cuadra = 1 + k.cuadratura * Math.cos(4 * a)
    v.x *= cuadra; v.z *= cuadra
    v.y += arriba * (k.alturaCuspide * (0.5 + 0.5 * Math.cos(k.cuspides * a + Math.PI / 4)) * smooth(0.05, 0.25, r) - 0.05 * (1 - smooth(0, R * 0.35, r)))
    pos.setXYZ(i, v.x, v.y, v.z)
  }
  geo.computeVertexNormals()
  return new THREE.Mesh(geo, material(THREE, k.material, k.color, { roughness: 0.28, clearcoat: 0.9, clearcoatRoughness: 0.15, sheen: 0.3, sheenColor: new THREE.Color('#fff3e6') }))
}

function encia(THREE, c) {
  const e = c.encia
  // corte de la encía: cresta redondeada arriba (donde asoma el diente) y base ancha que se funde hacia abajo
  const w = e.ancho / 2, h = e.alto, s = new THREE.Shape()
  s.moveTo(-w, -h * 0.5)
  s.bezierCurveTo(-w * 1.02, h * 0.05, -w * 0.62, h * 0.5, 0, h * 0.5)
  s.bezierCurveTo(w * 0.62, h * 0.5, w * 1.02, h * 0.05, w, -h * 0.5)
  s.bezierCurveTo(w * 0.6, -h * 0.58, -w * 0.6, -h * 0.58, -w, -h * 0.5)
  const geo = extruir(THREE, s, { fondo: e.fondo, bisel: 0.12, segmentos: 10, curva: 64 })
  const mat = material(THREE, 'satinado', e.color, { transparent: true, opacity: e.opacidad, depthWrite: false, roughness: 0.35, clearcoat: 0.6, emissive: new THREE.Color(e.color), emissiveIntensity: 0 })
  const m = new THREE.Mesh(geo, mat)
  m.renderOrder = 2
  return { m, mat }
}

export function construir(THREE, renderer, base) {
  const cfg = { ...base, ...implante }
  const grupo = new THREE.Group()
  const pieza = new THREE.Group(); grupo.add(pieza)
  pieza.position.y = -0.05
  const t = tornillo(THREE, cfg.tornillo); pieza.add(t)
  const pl = pilar(THREE, cfg); pieza.add(pl)
  const co = corona(THREE, cfg); co.position.y = 0.16; pieza.add(co)
  let gum = null
  if (cfg.encia.visible) { gum = encia(THREE, cfg); gum.m.position.y = -cfg.encia.alto / 2 + 0.1; pieza.add(gum.m) }
  const partes = {}
  for (const [n, p] of Object.entries(cfg.partes)) partes[n] = ancla(THREE, pieza, n, p)
  const D = cfg.despiece
  const ease = (a, b, p) => { const x = clamp((p - a) / (b - a)); return 1 - Math.pow(1 - x, 3) }
  return {
    grupo, partes, alto: cfg.alto,
    setProgreso(p, color) {
      // montaje en orden: tornillo (gira y entra) → pilar → corona
      const kt = ease(0.0, 0.4, p), kp = ease(0.35, 0.62, p), kc = ease(0.55, 0.9, p)
      t.position.y = D.tornillo * (1 - kt); t.rotation.y = D.giroTornillo * (1 - kt)
      pl.position.y = D.pilar * (1 - kp)
      co.position.y = 0.16 + D.corona * (1 - kc)
      partes.corona.position.y = cfg.partes.corona[1] + D.corona * (1 - kc)
      partes.pilar.position.y = cfg.partes.pilar[1] + D.pilar * (1 - kp)
      partes.tornillo.position.y = cfg.partes.tornillo[1] + D.tornillo * (1 - kt)
      if (gum) { gum.mat.emissive.set(cfg.encia.color).lerp(color, 0.25); gum.mat.emissiveIntensity = 0.04 + 0.12 * smooth(0.85, 1, p) }
    },
  }
}
