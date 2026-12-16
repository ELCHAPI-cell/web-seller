// window.render({ p, w, h, cx, cy, alto, yaw, elev, fy, particulas, bloom, fondo, partes:[…] }) → { img, partes }
import { crearEscena } from './motor/escena-base.js'
import { construir } from './protagonista.js'
import cfg from './protagonista-config.js'

const canvas = document.getElementById('c')
let escena = null, clave = ''
window.render = async (op) => {
  const o = { p: 0, w: 1440, h: 900, cx: 0.5, cy: 0.5, alto: 0.42, yaw: 0, elev: 9, fy: 0, particulas: 12000, bloom: true, ...op }
  const k = [o.particulas, o.bloom, o.fondo].join('|')
  if (k !== clave) {
    if (escena) escena.destruir()
    escena = crearEscena(canvas, { cfg, construir, particulas: o.particulas, bloom: o.bloom, balanceo: false, dpr: 1, preservar: true, fondo: o.fondo })
    clave = k
  }
  canvas.style.width = o.w + 'px'; canvas.style.height = o.h + 'px'
  escena.setTamano(o.w, o.h)
  escena.setCamara(o, true); escena.setGiro(0, 0); escena.setProgreso(o.p, true)
  escena.renderAhora(o.t ?? 4.2)
  const partes = {}
  for (const n of Object.keys(escena.partes)) { const q = escena.proyecta(n); partes[n] = [+(q.x / o.w).toFixed(4), +(q.y / o.h).toFixed(4)] }
  return { img: canvas.toDataURL('image/png'), partes }
}
window.listo = true
const q = new URLSearchParams(location.search)
if (q.has('p')) { const n = (k, d) => (q.has(k) ? Number(q.get(k)) : d); window.render({ p: n('p', 0), w: innerWidth, h: innerHeight, alto: n('alto', 0.42), yaw: n('yaw', 0), elev: n('elev', 9) }) }
