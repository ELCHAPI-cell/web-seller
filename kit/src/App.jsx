// DEMO DEL KIT — solo para probar el motor. Cada web escribe su propia App (diseño, textos reales, secciones).
import { useEffect, useRef } from 'react'
import escenas from './escenas.json'
import cfg from './protagonista-config.js'
import { construir } from './protagonista.js'

const R = './render/'
const FOTOGRAMAS = { d: Array.from({ length: 24 }, (_, i) => `${R}fot-d-${String(i).padStart(2, '0')}.webp`), m: Array.from({ length: 24 }, (_, i) => `${R}fot-m-${String(i).padStart(2, '0')}.webp`) }

function Seccion({ id, titulo, texto, lado = 'izq' }) {
  return (
    <section id={id} className={`relative z-10 min-h-[110svh] flex items-center px-6 md:px-16 ${lado === 'der' ? 'md:justify-end' : ''}`}>
      <div className="max-w-md rounded-2xl bg-black/75 p-6 text-white backdrop-blur-md" data-aparece>
        <h2 className="text-3xl font-semibold leading-tight md:text-5xl" data-titulo>{titulo}</h2>
        <p className="mt-3 text-base text-white">{texto}</p>
        <picture className="solo-estatico mt-4">
          <source media="(max-width: 767px)" srcSet={`${R}fija-${id}-m.webp`} />
          <img src={`${R}fija-${id}-d.webp`} alt="" width="800" height="500" loading="lazy" className="w-full rounded-xl" />
        </picture>
      </div>
    </section>
  )
}

export default function App() {
  const lienzo = useRef(null), visorCaja = useRef(null)
  useEffect(() => {
    let director, scroll, editor, visor, ctx, vivo = true
    ;(async () => {
      const [{ gsap }, { ScrollTrigger }, { default: Lenis }, { montarDirector, iniciarScroll }, { montarEditor }] = await Promise.all([
        import('gsap'), import('gsap/ScrollTrigger'), import('lenis'), import('./motor/director.js'), import('./motor/editor.js'),
      ])
      if (!vivo) return
      gsap.registerPlugin(ScrollTrigger)
      scroll = iniciarScroll({ Lenis, gsap, ScrollTrigger })
      director = montarDirector({ lienzo: lienzo.current, escenas, cfg, construir, fotogramas: FOTOGRAMAS, gsap, ScrollTrigger })
      editor = montarEditor({ escenas, director })
      window.__director = director
      // 2D: títulos que entran con el scroll (solo con movimiento)
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        ctx = gsap.context(() => {
          gsap.utils.toArray('[data-aparece]').forEach((el) => gsap.from(el, { y: 60, rotateX: -12, transformPerspective: 800, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } }))
        })
      }
    })()
    return () => { vivo = false; if (ctx) ctx.revert(); if (visor) visor.cerrar(); if (editor) editor.destruir(); if (director) director.destruir(); if (scroll) scroll.destruir() }
  }, [])

  function abrirVisor() {
    import('./motor/visor.js').then(({ montarVisor }) => {
      const v = montarVisor({ caja: visorCaja.current, director: window.__director, puntos: [{ parte: 'aro', texto: 'Aro', giro: [0, 0.2] }, { parte: 'boca', texto: 'Boca', giro: [0.4, 0.5] }] })
      if (!v) alert('El visor necesita el 3D (no disponible en este modo).')
    })
  }

  return (
    <>
      <picture>
        <source media="(max-width: 767px)" srcSet={`${R}poster-m.webp`} />
        <img className="poster-3d" src={`${R}poster-d.webp`} alt="" fetchPriority="high" width="1600" height="900" />
      </picture>
      <canvas ref={lienzo} className="lienzo-3d" aria-hidden="true" />
      <main className="relative">
        <section id="portada" className="relative z-10 flex min-h-svh items-end px-6 pb-16 md:items-center md:px-16">
          <div className="max-w-xl text-white">
            <p className="text-sm uppercase tracking-widest text-white/80">Kit WEB SELLER · demo</p>
            <h1 className="mt-2 text-5xl font-semibold leading-none md:text-7xl">Un objeto, toda la página</h1>
            <p className="mt-4 text-lg text-white/85">Director de poses, escena 3D, fotogramas, imágenes fijas y editor <code>?editor=1</code>.</p>
          </div>
        </section>
        <Seccion id="detalle" titulo="Primer plano" texto="La cámara se acerca a una parte del objeto." lado="der" />
        <Seccion id="giro" titulo="Gira y cambia la luz" texto="El progreso enciende el aro y cambia el fondo." />
        <section id="final" className="relative z-10 flex min-h-svh flex-col items-center justify-end gap-4 px-6 pb-20 text-center">
          <h2 className="rounded-xl bg-black/75 px-4 py-2 text-3xl font-semibold text-white md:text-5xl">Gíralo tú</h2>
          <div ref={visorCaja} role="group" className="h-72 w-full max-w-md rounded-2xl bg-black/30" aria-label="Objeto en 3D: arrastra o usa las flechas para girarlo" />
          <button type="button" onClick={abrirVisor} className="rounded-full bg-white px-6 py-3 font-semibold text-black">Girar en 3D</button>
          <a href="tel:+34000000000" className="rounded-full bg-black px-6 py-3 font-semibold text-white">Acción principal (demo)</a>
        </section>
      </main>
    </>
  )
}
