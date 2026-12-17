/*
 * KIT WEB SELLER · visor.js — girar el protagonista arrastrando (ratón y dedo), con puntos tocables
 * -------------------------------------------------------------------------------------------------
 * Sale de LowCort lc-visor360.js. Presta el MISMO lienzo del director (un solo contexto WebGL en la página):
 * al abrir el visor, el lienzo se mueve a la caja; al cerrar, vuelve. Teclado: flechas giran; Escape cierra.
 * Puntos tocables: botones HTML colocados sobre las partes del protagonista (proyecta) — accesibles y táctiles.
 */
export function montarVisor({ caja, director, puntos = [], alCambiarPunto }) {
  const escena = director.prestar(caja)
  if (!escena) return null
  const ac = new AbortController(), on = (t, e, f, o = {}) => t.addEventListener(e, f, { ...o, signal: ac.signal })
  let yaw = 0, pitch = 0, arrastre = null, raf = 0
  caja.style.touchAction = 'pan-y'
  caja.tabIndex = 0
  caja.setAttribute('role', 'application')
  caja.setAttribute('aria-label', caja.getAttribute('aria-label') || 'Objeto en 3D: arrastra o usa las flechas para girarlo')
  on(caja, 'pointerdown', (e) => { arrastre = { x: e.clientX, y: e.clientY, yaw, pitch }; caja.setPointerCapture(e.pointerId) })
  on(caja, 'pointermove', (e) => {
    if (!arrastre) return
    const dx = e.clientX - arrastre.x, dy = e.clientY - arrastre.y
    if (e.pointerType === 'touch' && Math.abs(dy) > Math.abs(dx) * 1.2) return   // en móvil, el gesto vertical es scroll
    yaw = arrastre.yaw + dx * 0.01; pitch = arrastre.pitch + dy * 0.004
    escena.setGiro(yaw, pitch)
  })
  const suelta = () => { arrastre = null }
  on(caja, 'pointerup', suelta); on(caja, 'pointercancel', suelta)
  on(caja, 'keydown', (e) => {
    if (e.key === 'ArrowLeft') yaw -= 0.25; else if (e.key === 'ArrowRight') yaw += 0.25
    else if (e.key === 'ArrowUp') pitch -= 0.1; else if (e.key === 'ArrowDown') pitch += 0.1
    else return
    e.preventDefault(); escena.setGiro(yaw, pitch)
  })
  // puntos tocables
  const capa = document.createElement('div')
  capa.style.cssText = 'position:absolute;inset:0;pointer-events:none'
  caja.style.position = caja.style.position || 'relative'
  caja.appendChild(capa)
  const botones = puntos.map((pt) => {
    const b = document.createElement('button')
    b.type = 'button'; b.className = 'visor-punto'; b.textContent = pt.texto
    b.style.cssText = 'position:absolute;left:0;top:0;pointer-events:auto;transform:translate(-50%,-50%)'
    b.addEventListener('click', () => { if (pt.giro) { yaw = pt.giro[0]; pitch = pt.giro[1] || 0; escena.setGiro(yaw, pitch) } if (alCambiarPunto) alCambiarPunto(pt) })
    capa.appendChild(b); return { b, pt }
  })
  const coloca = () => {
    raf = requestAnimationFrame(coloca)
    for (const { b, pt } of botones) { const q = escena.proyecta(pt.parte); b.style.left = q.x + 'px'; b.style.top = q.y + 'px'; b.style.opacity = q.visible ? '1' : '0.25' }
  }
  coloca()
  return {
    girar(y, p = 0) { yaw = y; pitch = p; escena.setGiro(y, p) },
    cerrar() { ac.abort(); cancelAnimationFrame(raf); capa.remove(); director.devolver() },
  }
}
