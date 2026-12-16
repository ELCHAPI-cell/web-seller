// Movimiento: GSAP + ScrollTrigger + Lenis, y detección de la versión ligera.
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

const mq = (q) => typeof window !== 'undefined' && window.matchMedia(q).matches
const conn = typeof navigator !== 'undefined' ? navigator.connection : null

// Versión ligera: movimiento reducido, ahorro de datos o conexión 2G → sin 3D, sin pin, sin Lenis.
// También se puede forzar con ?ligera en la URL (útil para revisar).
export const LITE =
  mq('(prefers-reduced-motion: reduce)') ||
  !!conn?.saveData ||
  /(^|-)2g$/.test(conn?.effectiveType || '') ||
  (typeof location !== 'undefined' && /[?&]ligera\b/.test(location.search))

export const DESKTOP = () => mq('(min-width: 1024px)')

// Animación de entrada de la portada: solo en escritorio con movimiento. En móvil la portada llega ya generada
// (prerender, aprendizaje 014) y se muestra tal cual, sin esconderla para animarla: así lo principal sale antes.
// En el servidor (al generar la portada) vale false, de modo que el HTML generado trae el texto visible.
export const INTRO = typeof window !== 'undefined' && !LITE && DESKTOP()

// Quita la clase que esconde el texto de la portada en escritorio mientras llega el JavaScript (ver index.html).
export function introLista() {
  if (typeof document !== 'undefined') document.documentElement.classList.remove('intro')
}

// Velocidad del scroll en px/s, la lee la cinta de especialidades.
export const scrollVelocity = { current: 0 }

// Estado que comparte la cruz 3D con el scroll (se escribe desde ScrollTrigger, se lee en cada fotograma).
export const cruz = {
  abierto: 0, giro: 0, activa: -1,
  zoom: 0, // 0..1: transición 3D hacia la franja de cifras (la cámara se acerca a la cruz)
  arrastre: { x: 0, y: 0, activo: false }, // giro extra cuando el usuario arrastra la cruz
  elegir: null, // función (índice de área) que pone PortadaAreas: clic en un brazo → ir a esa área
}

let lenis = null
export function startLenis() {
  if (LITE || lenis) return lenis
  // En táctil Lenis deja el scroll nativo del dedo (syncTouch: false por defecto): solo suaviza rueda y anclas.
  lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 3.2), anchors: { offset: -72 } })
  lenis.on('scroll', (e) => {
    scrollVelocity.current = e.velocity * 60
    ScrollTrigger.update()
  })
  gsap.ticker.add((t) => lenis.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
  return lenis
}

export function scrollToY(y) {
  if (lenis) lenis.scrollTo(y)
  else window.scrollTo({ top: y, behavior: LITE ? 'auto' : 'smooth' })
}

export function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: -72 })
  else el.scrollIntoView({ behavior: LITE ? 'auto' : 'smooth' })
  el.setAttribute('tabindex', '-1')
  el.focus({ preventScroll: true })
}

export { gsap, ScrollTrigger }
