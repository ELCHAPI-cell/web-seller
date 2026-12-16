/*
 * KIT WEB SELLER · director.js — un lienzo fijo para toda la página y el protagonista que la recorre
 * --------------------------------------------------------------------------------------------------
 * Sale de LowCort lc-director.js, sin Shopify ni despertador. Las tomas están en escenas.json:
 *   { "escenas": [ { "id", "seccion": "#selector", "pose": {cx,cy,alto,yaw,elev,fy}, "poseMovil": {...},
 *                    "progreso": 0–1, "transicion": { "curva": "sine.inOut", "duracion": 0.76 } } ],
 *     "dock": { "desde": "#selector", "pose": {...} } }
 * Cada escena se alcanza cuando el centro de su sección llega al centro de la pantalla. GSAP ScrollTrigger
 * (scrub) interpola pose y progreso entre escenas: eso son las transiciones 3D. Lenis da el scroll suave.
 *
 * Modos (consola siempre; con ?debug=1 un panel):
 *   3d          escritorio: tras la carga, en reposo · móvil: al primer gesto, con menos partículas.
 *               Calidad ADAPTABLE: DPR → partículas → brillo; < 15 fps con todo al mínimo → fotogramas.
 *   fotogramas  24 WebP de la misma escena (sin WebGL, poca memoria, 2 núcleos, ?fotogramas).
 *   estatico    prefers-reduced-motion o ?ligera: imágenes fijas por sección (las pone la web con CSS).
 * Se pausa con la pestaña oculta y cuando el lienzo no se ve (idea de sleep-clock-hero).
 */
import { clamp, smooth, CLAVES } from './util.js'

const Q = typeof location !== 'undefined' ? new URLSearchParams(location.search) : new URLSearchParams()
const lerp = (a, b, t) => a + (b - a) * t

export function modoInicial() {
  if (Q.has('ligera') || matchMedia('(prefers-reduced-motion: reduce)').matches) return ['estatico', 'movimiento reducido o ?ligera: imágenes fijas']
  if (navigator.connection && navigator.connection.saveData) return ['estatico', 'ahorro de datos activado']
  if (Q.has('fotogramas')) return ['fotogramas', '?fotogramas en la URL (prueba)']
  try { const c = document.createElement('canvas'); if (!(c.getContext('webgl2') || c.getContext('webgl'))) return ['fotogramas', 'sin WebGL'] } catch { return ['fotogramas', 'sin WebGL'] }
  if (navigator.deviceMemory && navigator.deviceMemory <= 2) return ['fotogramas', `poca memoria (${navigator.deviceMemory} GB)`]
  if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) return ['fotogramas', `${navigator.hardwareConcurrency} núcleos`]
  return ['3d', esMovil() ? '3D en móvil (al primer gesto)' : '3D en escritorio (tras la carga)']
}
export const esMovil = () => matchMedia('(max-width: 767px), (pointer: coarse)').matches

/**
 * montarDirector({ lienzo, escenas, cfg, construir, fotogramas: { d: [urls], m: [urls] }, alCambiarModo })
 * Devuelve { destruir, diag, previsualizar(pose|null), medir, escena(), prestar(caja), devolver() }
 */
export function montarDirector(op) {
  const { lienzo, escenas: E, cfg, construir } = op
  const d = document.documentElement
  const DEBUG = Q.get('debug') === '1'
  const ac = new AbortController()
  const on = (t, ev, fn, o = {}) => t.addEventListener(ev, fn, { ...o, signal: ac.signal })
  const timers = []
  const movil = esMovil()
  let muerto = false, escena = null, fotos = null, c2d = null
  const diag = { modo: 'cargando', motivo: '', fps: 0, nivel: 0, particulas: 0, dpr: 0, bloom: false, dock: false, errores: [] }
  let panel = null
  function ponModo(modo, motivo) {
    const cambia = diag.modo !== modo || diag.motivo !== motivo
    diag.modo = modo; diag.motivo = motivo
    lienzo.dataset.modo = modo; d.dataset.modo3d = modo
    if (cambia) console.info(`WEB 3D · modo=${modo} · ${motivo}`)
    if (op.alCambiarModo) op.alCambiarModo(modo, motivo)
    pintaPanel()
  }
  function pintaPanel() {
    if (!DEBUG) return
    if (!panel) { panel = document.createElement('div'); panel.setAttribute('aria-hidden', 'true'); panel.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:2147483000;padding:8px 10px;border-radius:10px;background:rgba(10,9,8,.86);color:#f5efe6;font:12px/1.45 ui-monospace,Menlo,monospace;pointer-events:none;white-space:pre-wrap;max-width:min(420px,calc(100vw - 16px))'; document.body.appendChild(panel) }
    panel.textContent = `modo: ${diag.modo}\nmotivo: ${diag.motivo}\nfps: ${diag.fps ? diag.fps.toFixed(0) : '—'} · partículas: ${diag.particulas} · DPR: ${diag.dpr ? diag.dpr.toFixed(2) : '—'} · brillo: ${diag.bloom ? 'sí' : 'no'}\nnivel: ${diag.nivel} · dock: ${diag.dock ? 'sí' : 'no'}${diag.errores.length ? '\nERROR: ' + diag.errores.join(' | ') : ''}`
  }

  /* ---------- poses y marcas de scroll ---------- */
  const poseDe = (e) => ({ cx: 0.5, cy: 0.5, alto: 0.42, yaw: 0, elev: 9, fy: 0, ...e.pose, ...(movil && e.poseMovil ? e.poseMovil : {}) })
  let marcas = [], yDock = 1e12, manual = null
  const arriba = (el) => el.getBoundingClientRect().top + window.scrollY
  function medir() {
    const vh = innerHeight, lista = []
    E.escenas.forEach((e, i) => {
      const el = document.querySelector(e.seccion)
      if (!el) { if (i === 0) lista.push({ y: 0, v: poseDe(e), p: e.progreso ?? 0, e }); return }
      const y = i === 0 ? 0 : Math.max(0, arriba(el) + Math.min(el.offsetHeight, vh) / 2 - vh / 2)
      lista.push({ y, v: poseDe(e), p: e.progreso ?? 0, e })
    })
    lista.sort((a, b) => a.y - b.y)
    for (let i = 1; i < lista.length; i++) lista[i].y = Math.max(lista[i].y, lista[i - 1].y + 1)
    marcas = lista
    const dk = E.dock && E.dock.desde && document.querySelector(E.dock.desde)
    yDock = dk ? arriba(dk) - vh * 0.3 : 1e12
    construyeLinea()
  }

  /* ---------- GSAP: una línea de tiempo con scrub recorre las escenas ---------- */
  const gsap = op.gsap, ST = op.ScrollTrigger
  const estadoPose = { ...(marcas[0] ? marcas[0].v : poseDe(E.escenas[0])), p: E.escenas[0].progreso ?? 0 }
  let tl = null, st = null
  function construyeLinea() {
    if (!gsap || !ST || !marcas.length) return
    if (!tl) tl = gsap.timeline({ paused: true })
    tl.clear()
    tl.set(estadoPose, { ...marcas[0].v, p: marcas[0].p }, 0)
    for (let i = 1; i < marcas.length; i++) {
      const a = marcas[i - 1], b = marcas[i], len = b.y - a.y
      const tr = b.e.transicion || {}, dur = clamp(tr.duracion ?? 0.76, 0.05, 1)
      const va = { ...a.v, p: a.p }, vb = { ...b.v, p: b.p }
      tl.fromTo(estadoPose, va, { ...vb, duration: Math.max(0.001, len * dur), ease: tr.curva || 'sine.inOut', immediateRender: false }, a.y + len * (1 - dur) / 2)
    }
    tl.set({}, {}, Math.max(1, marcas[marcas.length - 1].y + 1))
    if (!st) st = ST.create({ trigger: document.body, start: 0, end: () => (tl ? tl.duration() : 1), animation: tl, scrub: true })
    else st.refresh()
    tl.time(Math.min(tl.duration(), window.scrollY))
  }
  function poseManual(y) {
    let j = 0
    while (j < marcas.length - 2 && y > marcas[j + 1].y) j++
    const a = marcas[j], b = marcas[Math.min(j + 1, marcas.length - 1)]
    const t = b === a ? 0 : smooth(0.12, 0.88, (y - a.y) / (b.y - a.y))
    const v = {}
    for (const k of CLAVES) v[k] = lerp(a.v[k], b.v[k], y >= b.y ? 1 : t)
    v.p = lerp(a.p, b.p, y >= b.y ? 1 : t)
    return v
  }
  function estado() {
    const y = window.scrollY
    const dock = y >= yDock
    let v
    if (manual) v = { ...manual }
    else if (dock && E.dock) v = { ...poseDe({ pose: E.dock.pose }), p: E.dock.progreso ?? (marcas.at(-1)?.p ?? 1) }
    else if (tl) { if (Math.abs(tl.time() - y) > 1) tl.time(Math.min(tl.duration(), y)); v = { ...estadoPose } }
    else if (marcas.length) v = poseManual(y)
    else v = { ...poseDe(E.escenas[0]), p: 0 }
    return { y, v, dock: dock && !manual }
  }

  /* ---------- tamaño ---------- */
  let W = innerWidth, H = innerHeight
  function ajusta() {
    W = lienzo.clientWidth || innerWidth; H = lienzo.clientHeight || innerHeight
    if (escena) escena.setTamano(W, H)
    if (c2d) { const k = Math.min(devicePixelRatio || 1, 1.5); lienzo.width = Math.round(W * k); lienzo.height = Math.round(H * k) }
  }

  /* ---------- calidad adaptable ---------- */
  const dprMax = Math.min(window.devicePixelRatio || 1, movil ? 1.5 : 1.75)
  const NP = cfg.particulas || { escritorio: 12000, movil: 3000 }
  const NIVELES = movil
    ? [{ dpr: dprMax, particulas: NP.movil, bloom: false }, { dpr: Math.min(dprMax, 1.25), particulas: NP.movil, bloom: false }, { dpr: 1, particulas: Math.round(NP.movil / 2), bloom: false }, { dpr: 0.85, particulas: 0, bloom: false }]
    : [{ dpr: dprMax, particulas: NP.escritorio, bloom: true }, { dpr: Math.min(dprMax, 1.3), particulas: NP.escritorio, bloom: true }, { dpr: 1, particulas: Math.round(NP.escritorio / 2), bloom: true }, { dpr: 1, particulas: Math.round(NP.escritorio / 4), bloom: false }, { dpr: 0.8, particulas: 0, bloom: false }]
  let nivel = 0, malas = 0, tCambio = 0, tInicio = 0
  function aplicaNivel(n, motivo) {
    nivel = n; escena.setCalidad(NIVELES[n]); tCambio = performance.now()
    Object.assign(diag, { nivel: n, ...escena.calidad() })
    if (motivo) ponModo('3d', motivo)
  }
  function vigila() {
    if (!escena || muerto) return
    const ms = escena.msPorFotograma(), ahora = performance.now()
    if (ms) diag.fps = 1000 / ms
    Object.assign(diag, escena.calidad()); pintaPanel()
    if (document.hidden || !visible || ahora - tInicio < 2500 || ahora - tCambio < 2000 || !ms) return
    if (ms > 22 && nivel < NIVELES.length - 1) { aplicaNivel(nivel + 1, `3D con calidad reducida (nivel ${nivel + 1}): ${ms.toFixed(0)} ms por fotograma`); malas = 0; return }
    if (nivel === NIVELES.length - 1 && ms > 66) {
      malas++; escena.reiniciarMedida(); tCambio = ahora
      if (malas >= 3) { escena.destruir(); escena = null; diag.fps = 0; iniciaFotos(`menos de 15 fps (${ms.toFixed(0)} ms) con la calidad al mínimo`) }
    } else malas = 0
  }
  timers.push(setInterval(vigila, 1000))

  /* ---------- modo 3d ---------- */
  async function inicia3D(motivo) {
    if (escena || fotos || muerto) return
    try {
      ponModo('cargando', 'creando la escena 3D…')
      const { crearEscena } = await import('./escena-base.js')
      if (muerto) return
      escena = crearEscena(lienzo, { cfg, construir, particulas: NIVELES[0].particulas, bloom: NIVELES[0].bloom, dpr: NIVELES[0].dpr })
      ajusta()
      const s = estado(); escena.setCamara(s.v, true); escena.setProgreso(s.v.p, true)
      escena.iniciar(); escena.activo = true; tInicio = performance.now(); aplicaNivel(0)
      requestAnimationFrame(() => requestAnimationFrame(() => { if (!muerto) { ponModo('3d', motivo); lienzo.dataset.listo = 'si' } }))
    } catch (err) {
      diag.errores.push(String(err && err.message || err)); console.warn('WEB 3D: no disponible', err)
      escena = null; iniciaFotos('el 3D no se pudo crear: ' + (err && err.message || err))
    }
  }

  /* ---------- modo fotogramas ---------- */
  function iniciaFotos(motivo) {
    if (fotos || muerto) return
    const urls = ((op.fotogramas || {})[movil ? 'm' : 'd'] || [])
    if (!urls.length) { ponModo('estatico', motivo + ' · no hay fotogramas: imagen fija'); return }
    // el lienzo del 3D puede tener ya un contexto WebGL: se cambia por uno limpio para dibujar en 2D
    const nuevo = lienzoRef.cloneNode(false); lienzoRef.replaceWith(nuevo)
    c2d = nuevo.getContext('2d'); lienzoRef = nuevo
    fotos = urls.map(() => null)
    urls.forEach((u, i) => { const im = new Image(); im.decoding = 'async'; im.src = u; im.decode().then(() => { fotos[i] = im; if (i === 0) { ajusta(); ponModo('fotogramas', motivo) } pide() }, () => {}) })
  }
  let lienzoRef = lienzo
  function dibujaFotos(s) {
    const n = fotos.length - 1, x = clamp(s.v.p) * n
    let i = Math.round(x), img = fotos[i]
    for (let dd = 1; !img && dd <= n; dd++) img = fotos[i - dd] || fotos[i + dd]
    if (!img) return
    const cw = lienzoRef.width, ch = lienzoRef.height
    const k = Math.max(cw / img.width, ch / img.height)
    const w = img.width * k, h = img.height * k
    c2d.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h)
  }

  /* ---------- bucle ---------- */
  let raf = 0, enMarcha = false, sucio = true, ultimoY = -1, dockAntes = false, visible = true
  function paso() {
    raf = requestAnimationFrame(paso)
    if (muerto) return
    const s = estado()
    if (s.dock !== dockAntes) { dockAntes = s.dock; diag.dock = s.dock; lienzoRef.dataset.dock = s.dock ? 'si' : 'no'; ajusta() }
    d.style.setProperty('--progreso', s.v.p.toFixed(4))
    if (escena) { escena.setCamara(s.v); escena.setProgreso(s.v.p) }
    if (fotos) dibujaFotos(s)
    if (op.alPaso) op.alPaso(s, escena)
    if (!escena && s.y === ultimoY && !sucio) { cancelAnimationFrame(raf); enMarcha = false }
    sucio = false; ultimoY = s.y
  }
  function arranca() { if (!enMarcha && !muerto) { enMarcha = true; raf = requestAnimationFrame(paso) } }
  function pide() { sucio = true; arranca() }
  on(window, 'scroll', pide, { passive: true })
  let tRes = 0
  on(window, 'resize', () => { ajusta(); clearTimeout(tRes); tRes = setTimeout(() => { medir(); pide() }, 150) }, { passive: true })
  if (!movil) {
    on(window, 'pointermove', (e) => { if (escena && !prestado) escena.setRaton((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1) }, { passive: true })
    on(document, 'pointerleave', () => escena && escena.soltarRaton())
  }
  const pausa = () => { if (!escena) return; if (document.hidden || !visible) { escena.parar() } else { escena.reiniciarMedida(); escena.iniciar(); tCambio = performance.now() } }
  on(document, 'visibilitychange', pausa)
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; pausa() }); io.observe(lienzo); ac.signal.addEventListener('abort', () => io.disconnect()) }

  /* ---------- visor: arrastrar para girar (ratón y dedo) en una caja propia ---------- */
  let prestado = null
  function prestar(caja) {
    if (!escena || prestado) return null
    prestado = { caja, padre: lienzoRef.parentNode, sig: lienzoRef.nextSibling }
    caja.appendChild(lienzoRef); lienzoRef.dataset.prestado = 'si'
    escena.soltarRaton(); escena.setBalanceo(false); ajusta()
    return escena
  }
  function devolver() {
    if (!prestado) return
    prestado.padre.insertBefore(lienzoRef, prestado.sig); delete lienzoRef.dataset.prestado
    prestado = null
    if (escena) { escena.setBalanceo(true); escena.setGiro(0, 0) }
    ajusta(); pide()
  }

  /* ---------- arranque ---------- */
  const [modo, motivo] = modoInicial()
  const carga = () => (modo === 'fotogramas' ? iniciaFotos(motivo) : inicia3D(motivo))
  ajusta(); medir(); arranca()
  if (modo === 'estatico') ponModo('estatico', motivo)
  else if (movil || Q.has('gesto')) {
    ponModo('cargando', 'móvil: póster hasta el primer gesto (así el titular sale al instante)')
    const ev = ['scroll', 'touchstart', 'pointerdown', 'keydown', 'wheel']
    const go = () => { ev.forEach((n) => window.removeEventListener(n, go, true)); if (!muerto) carga() }
    ev.forEach((n) => window.addEventListener(n, go, { passive: true, capture: true, once: true, signal: ac.signal }))
  } else {
    const empieza = () => ('requestIdleCallback' in window ? requestIdleCallback(carga, { timeout: 1500 }) : setTimeout(carga, 300))
    if (document.readyState === 'complete') empieza(); else { on(window, 'load', empieza, { once: true }); timers.push(setTimeout(empieza, 4000)) }
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!muerto) { medir(); pide() } })
  on(window, 'load', () => { medir(); pide() })

  return {
    diag: () => ({ ...diag }),
    medir() { ajusta(); medir(); pide() },
    escena: () => escena,
    marcas: () => marcas.map((m) => ({ id: m.e.id, y: m.y })),
    /** Editor: fija una pose a mano (null = vuelve a mandar el scroll). */
    previsualizar(v) { manual = v; pide() },
    prestar, devolver,
    destruir() {
      muerto = true; ac.abort()
      timers.forEach((t) => { clearInterval(t); clearTimeout(t) })
      cancelAnimationFrame(raf)
      if (st) st.kill(); if (tl) tl.kill()
      if (escena) { escena.destruir(); escena = null }
      if (panel) panel.remove()
    },
  }
}

/** Lenis + ScrollTrigger sincronizados (nada de esto con movimiento reducido). */
export function iniciarScroll({ Lenis, gsap, ScrollTrigger }) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || Q.has('ligera')) return null
  const lenis = new Lenis({ duration: 1.1, smoothWheel: true })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (t) => lenis.raf(t * 1000)
  gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0)
  return { lenis, destruir() { gsap.ticker.remove(tick); lenis.destroy() } }
}
