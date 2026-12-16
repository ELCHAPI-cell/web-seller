// Laboratorio (puerta 1): el protagonista solo, desde protagonista-config.js, con su luz y su cambio.
// ?p=0.5 fija el progreso · ?variante=muela prueba src/alternativa-muela.js · ?yaw=0.6&elev=20 fija el ángulo · ?quieto=1 sin animación (capturas)
import { crearEscena } from './motor/escena-base.js'
import { construir as principal } from './protagonista.js'
import cfg from './protagonista-config.js'

const q = new URLSearchParams(location.search), n = (k, d) => (q.has(k) ? Number(q.get(k)) : d)
// ?variante=<nombre> prueba una alternativa del protagonista (src/alternativa-<nombre>.js) con la misma luz y cámara
const alternativas = import.meta.glob('./alternativa-*.js')
const construir = q.has('variante') ? (await alternativas[`./alternativa-${q.get('variante')}.js`]()).construir : principal
const canvas = document.getElementById('c')
const escena = crearEscena(canvas, { cfg, construir, particulas: n('n', 6000), bloom: q.get('bloom') !== '0', balanceo: !q.has('quieto') })
const tam = () => escena.setTamano(innerWidth, innerHeight)
tam(); addEventListener('resize', tam)
escena.setCamara({ cx: 0.5, cy: 0.45, alto: n('alto', 0.58), yaw: 0, elev: n('elev', 10), fy: n('fy', 0) }, true)
escena.setGiro(n('yaw', 0), 0)
const pIn = document.getElementById('p'), po = document.getElementById('po'), auto = document.getElementById('auto')
if (q.has('p') || q.has('quieto')) { auto.checked = false; pIn.value = n('p', 0) }
const setP = (v) => { escena.setProgreso(v, q.has('quieto')); pIn.value = v; po.textContent = Number(v).toFixed(2) }
setP(Number(pIn.value))
pIn.addEventListener('input', () => { auto.checked = false; setP(Number(pIn.value)) })
let yaw = n('yaw', 0), drag = null
canvas.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, yaw }; canvas.setPointerCapture(e.pointerId) })
canvas.addEventListener('pointermove', (e) => { if (drag) { yaw = drag.yaw + (e.clientX - drag.x) * 0.01; escena.setGiro(yaw, 0) } })
canvas.addEventListener('pointerup', () => { drag = null })
const t0 = performance.now()
;(function bucle() { requestAnimationFrame(bucle); if (auto.checked) setP((Math.sin((performance.now() - t0) / 1600 - Math.PI / 2) + 1) / 2) })()
if (q.has('quieto')) escena.renderAhora(); else escena.iniciar()
window.listo = true
