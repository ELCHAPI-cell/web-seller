/*
 * KIT WEB SELLER · editor.js — modo editor de escenas (?editor=1)
 * ----------------------------------------------------------------
 * Panel lateral para que Joan pula las tomas sin programar: elige una escena, mueve el protagonista y la cámara
 * con deslizadores, prueba la curva y la duración de la transición y copia el escenas.json resultante.
 * Lo que se toca aquí se ve al momento (el director deja de seguir el scroll mientras se edita).
 */
const CAMPOS = [
  ['cx', 'Posición horizontal', 0, 1, 0.01], ['cy', 'Posición vertical', 0, 1, 0.01], ['alto', 'Tamaño', 0.05, 3, 0.01],
  ['yaw', 'Giro (rad)', -3.15, 3.15, 0.01], ['elev', 'Altura cámara (°)', -30, 80, 1], ['fy', 'Mira a la altura', -1.5, 1.5, 0.01],
]
const CURVAS = ['sine.inOut', 'power2.inOut', 'power3.inOut', 'expo.inOut', 'circ.inOut', 'back.inOut(1.2)', 'none']

export function montarEditor({ escenas, director }) {
  if (new URLSearchParams(location.search).get('editor') !== '1') return null
  const datos = JSON.parse(JSON.stringify(escenas))
  const movil = matchMedia('(max-width: 767px)').matches
  let actual = 0
  const el = document.createElement('aside')
  el.setAttribute('aria-label', 'Editor de escenas')
  el.style.cssText = 'position:fixed;top:0;right:0;bottom:0;z-index:2147483001;width:min(340px,92vw);overflow:auto;background:rgba(14,13,12,.94);color:#f3eee7;font:13px/1.4 system-ui,sans-serif;padding:14px;box-shadow:-8px 0 30px rgba(0,0,0,.35)'
  document.body.appendChild(el)

  const poseDe = (e) => (movil ? { ...e.pose, ...(e.poseMovil || {}) } : e.pose)
  function previsualiza() {
    const e = datos.escenas[actual]
    director.previsualizar({ cx: 0.5, cy: 0.5, alto: 0.42, yaw: 0, elev: 9, fy: 0, ...poseDe(e), p: e.progreso ?? 0 })
  }
  function pinta() {
    const e = datos.escenas[actual]
    const pose = poseDe(e)
    el.innerHTML = `<h2 style="margin:0 0 8px;font-size:15px">Editor de escenas ${movil ? '(móvil)' : '(escritorio)'}</h2>
      <p style="margin:0 0 10px;opacity:.75">Cambia la toma, mira el resultado y pulsa «Copiar escenas.json». En móvil se guarda en poseMovil.</p>
      <label>Escena <select data-k="escena" style="width:100%">${datos.escenas.map((s, i) => `<option value="${i}" ${i === actual ? 'selected' : ''}>${i + 1}. ${s.id}</option>`).join('')}</select></label>
      ${CAMPOS.map(([k, t, a, b, paso]) => `<label style="display:block;margin-top:8px">${t}: <output>${(pose[k] ?? 0)}</output><input type="range" data-k="${k}" min="${a}" max="${b}" step="${paso}" value="${pose[k] ?? 0}" style="width:100%"></label>`).join('')}
      <label style="display:block;margin-top:8px">Luz / progreso: <output>${e.progreso ?? 0}</output><input type="range" data-k="progreso" min="0" max="1" step="0.01" value="${e.progreso ?? 0}" style="width:100%"></label>
      <label style="display:block;margin-top:8px">Curva de la transición <select data-k="curva" style="width:100%">${CURVAS.map((c) => `<option ${((e.transicion || {}).curva || 'sine.inOut') === c ? 'selected' : ''}>${c}</option>`).join('')}</select></label>
      <label style="display:block;margin-top:8px">Duración (parte del tramo de scroll): <output>${(e.transicion || {}).duracion ?? 0.76}</output><input type="range" data-k="duracion" min="0.1" max="1" step="0.02" value="${(e.transicion || {}).duracion ?? 0.76}" style="width:100%"></label>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px">
        <button data-a="ir">Ir a la escena</button><button data-a="scroll">Ver con scroll</button><button data-a="copiar">Copiar escenas.json</button><button data-a="cerrar">Cerrar</button>
      </div>
      <textarea readonly style="width:100%;height:120px;margin-top:10px;font:11px ui-monospace,monospace;background:#000;color:#cfc">${JSON.stringify(datos, null, 2)}</textarea>`
    el.querySelectorAll('button').forEach((b) => { b.style.cssText = 'background:#f3eee7;color:#111;border:0;border-radius:6px;padding:6px 9px;cursor:pointer' })
  }
  el.addEventListener('input', (ev) => {
    const k = ev.target.dataset.k; if (!k) return
    const e = datos.escenas[actual], v = Number(ev.target.value)
    if (k === 'escena') { actual = v; pinta(); previsualiza(); return }
    if (k === 'curva' || k === 'duracion') { e.transicion = { ...(e.transicion || {}), [k]: k === 'curva' ? ev.target.value : v } }
    else if (k === 'progreso') e.progreso = v
    else if (movil) e.poseMovil = { ...(e.poseMovil || {}), [k]: v }
    else e.pose = { ...e.pose, [k]: v }
    const out = ev.target.previousElementSibling; if (out && out.tagName === 'OUTPUT') out.textContent = ev.target.value
    el.querySelector('textarea').value = JSON.stringify(datos, null, 2)
    previsualiza()
  })
  el.addEventListener('click', async (ev) => {
    const a = ev.target.dataset.a; if (!a) return
    if (a === 'ir') { const m = director.marcas().find((x) => x.id === datos.escenas[actual].id); if (m) window.scrollTo({ top: m.y }); previsualiza() }
    if (a === 'scroll') director.previsualizar(null)
    if (a === 'copiar') { const t = JSON.stringify(datos, null, 2); try { await navigator.clipboard.writeText(t); ev.target.textContent = 'Copiado ✓' } catch { el.querySelector('textarea').select() } }
    if (a === 'cerrar') { director.previsualizar(null); el.remove() }
  })
  pinta(); previsualiza()
  return { destruir: () => el.remove(), datos }
}
