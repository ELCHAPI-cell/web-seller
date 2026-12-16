// Construye el protagonista desde protagonista-config.js (cada web escribe el suyo con las ayudas de formas.js).
import { torno, perfilSuave, material, ancla } from './motor/formas.js'

export function construir(THREE, renderer, cfg) {
  const grupo = new THREE.Group()
  const c = cfg.cuerpo
  const cuerpo = new THREE.Mesh(torno(THREE, perfilSuave(THREE, c.perfil, 80)), material(THREE, c.material, c.color))
  grupo.add(cuerpo)
  const a = cfg.aro
  const aroMat = new THREE.MeshStandardMaterial({ color: a.color, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0, roughness: 0.3 })
  const aro = new THREE.Mesh(new THREE.TorusGeometry(a.radio, a.grosor, 24, 160), aroMat)
  aro.rotation.x = Math.PI / 2; aro.position.y = a.altura
  grupo.add(aro)
  const partes = {}
  for (const [n, p] of Object.entries(cfg.partes)) partes[n] = ancla(THREE, grupo, n, p)
  return {
    grupo, partes, alto: cfg.alto,
    // el «cambio» del protagonista: el aro se enciende con el color de la luz
    setProgreso(p, color) { aroMat.emissive.copy(color); aroMat.emissiveIntensity = 0.1 + 1.6 * p },
  }
}
