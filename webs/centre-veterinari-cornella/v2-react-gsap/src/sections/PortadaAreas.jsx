import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger, cruz, LITE, DESKTOP, INTRO, introLista, scrollToId, scrollToY } from '../motion.js'
import { AREAS, NEGOCIO } from '../data.js'
import SplitText from '../components/SplitText.jsx'
import { CruzSuave } from '../components/Cruz.jsx'
import { BotonesCita, Estrellas, Eyebrow, Foto } from '../components/ui.jsx'

// El 3D se pide aparte (otro archivo .js) y solo si: escritorio, sin versión ligera y con WebGL.
const Cross3D = lazy(() => import('../components/Cross3D.jsx'))

function puede3D() {
  if (LITE || !DESKTOP()) return false
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch { return false }
}

// «Elige un área»: los cuatro botones (mismo componente en escritorio, sobre la cruz, y en móvil, sobre el carrusel).
function ElegirArea({ activa, onElegir, claro = false, className = '' }) {
  return (
    <div role="group" aria-label="Elige un área" className={`flex flex-wrap gap-2 ${className}`}>
      {AREAS.map((a, i) => {
        const on = activa === i
        const base = claro
          ? on ? 'border-lima bg-lima text-botella' : 'border-crema/35 text-crema hover:border-lima'
          : on ? 'border-botella bg-botella text-crema' : 'border-botella/25 text-botella hover:border-botella'
        return (
          <button key={a.id} type="button" aria-pressed={on} onClick={() => onElegir(i)}
            className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 px-3.5 text-sm font-semibold transition-colors ${base}`}>
            <span aria-hidden="true" className="tabular-nums opacity-70">{i + 1}</span>{a.nombre}
          </button>
        )
      })}
    </div>
  )
}

export default function PortadaAreas() {
  const wrap = useRef(null)
  const lienzo = useRef(null)
  const lista = useRef(null)
  const stAreas = useRef(null)
  const [con3D, setCon3D] = useState(false)
  const [activa, setActiva] = useState(-1) // escritorio: área que señala la cruz
  const [activaMovil, setActivaMovil] = useState(0) // móvil: tarjeta visible del carrusel

  useEffect(() => {
    // Se carga después del primer pintado: la portada se ve antes de que llegue el 3D.
    if (!puede3D()) return undefined
    const id = (window.requestIdleCallback || ((f) => setTimeout(f, 300)))(() => setCon3D(true))
    return () => (window.cancelIdleCallback || clearTimeout)(id)
  }, [])

  // Escritorio: ir a un área (desde los botones o pulsando un brazo de la cruz 3D).
  const elegir = (i) => {
    const st = stAreas.current
    if (st) scrollToY(st.start + ((st.end - st.start) * i) / 3 + 2)
    else { scrollToId(`area-${AREAS[i].id}`); setActiva(i) } // versión ligera: salto directo
  }
  useEffect(() => {
    cruz.elegir = elegir
    return () => { cruz.elegir = null }
  })

  // Móvil: el carrusel nativo pasa a la tarjeta elegida; y al deslizar con el dedo se marca su botón.
  const elegirMovil = (i) => {
    const el = lista.current?.children[i]
    if (!el) return
    lista.current.scrollTo({ left: el.offsetLeft - lista.current.offsetLeft - 16, behavior: LITE ? 'auto' : 'smooth' })
    setActivaMovil(i)
  }
  useEffect(() => {
    const ul = lista.current
    if (!ul) return undefined
    const f = () => {
      if (DESKTOP()) return
      const w = ul.children[0]?.offsetWidth || 1
      setActivaMovil(Math.max(0, Math.min(3, Math.round(ul.scrollLeft / (w + 16)))))
    }
    ul.addEventListener('scroll', f, { passive: true })
    return () => ul.removeEventListener('scroll', f)
  }, [])

  // Escritorio: arrastrar la cruz para girarla (al soltar vuelve sola). Con teclado se usan los botones.
  useEffect(() => {
    const el = lienzo.current
    if (!el || !con3D) return undefined
    let x0 = 0, y0 = 0
    const down = (e) => { cruz.arrastre.activo = true; x0 = e.clientX; y0 = e.clientY; el.style.cursor = 'grabbing' }
    const move = (e) => {
      if (!cruz.arrastre.activo) return
      cruz.arrastre.x = Math.max(-0.9, Math.min(0.9, (e.clientX - x0) / 260))
      cruz.arrastre.y = Math.max(-0.7, Math.min(0.7, (e.clientY - y0) / 260))
    }
    const up = () => { cruz.arrastre.activo = false; el.style.cursor = 'grab' }
    // Movimiento y suelta en la ventana: así el arrastre sigue aunque el ratón salga de la cruz,
    // y la cruz 3D sigue recibiendo su clic (pulsar un brazo = ir a esa área).
    el.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    return () => {
      el.removeEventListener('pointerdown', down); window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up)
    }
  }, [con3D])

  useGSAP(
    () => {
      if (LITE) { introLista(); return }
      const mm = gsap.matchMedia()
      // Escritorio: la cruz se abre al dejar la portada y gira hacia cada área.
      mm.add('(min-width: 1024px)', () => {
        ScrollTrigger.create({
          trigger: '#portada', start: 'top top', end: 'bottom 35%', scrub: true,
          onUpdate: (s) => { cruz.abierto = s.progress },
        })
        stAreas.current = ScrollTrigger.create({
          trigger: '#areas-lista', start: 'top 55%', end: 'bottom 55%', scrub: true,
          onUpdate: (s) => {
            const g = s.progress * 3
            cruz.giro = g
            const i = Math.min(3, Math.round(g))
            if (cruz.activa !== i) { cruz.activa = i; setActiva(i) }
          },
          onLeaveBack: () => { cruz.activa = -1; setActiva(-1) },
        })
        gsap.utils.toArray('.area-panel').forEach((el) => {
          gsap.from(el.querySelectorAll('.area-in'), {
            y: 36, duration: 0.9, ease: 'power3.out', stagger: 0.07,
            scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          })
        })
        gsap.to('.portada-foto img', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '#portada', start: 'top top', end: 'bottom top', scrub: true } })

        // TRANSICIÓN 3D hacia la franja de cifras: el panel verde crece hasta llenar la pantalla
        // mientras la cámara se acerca a la cruz y esta se desvanece. Al acabar, la franja de cifras
        // (del mismo verde) sigue sin corte.
        const sticky = wrap.current.querySelector('.panel-sticky')
        const izquierda = () => -sticky.getBoundingClientRect().left - 2
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: '.transicion-cifras', start: 'top bottom', end: 'bottom bottom', scrub: 0.4, invalidateOnRefresh: true,
            onUpdate: (s) => { cruz.zoom = s.progress },
            onLeaveBack: () => { cruz.zoom = 0 },
          },
        })
        tl.to('.panel-fondo', { left: izquierda, top: 0, bottom: 0, right: 0, borderRadius: 0, ease: 'power2.inOut', duration: 1 }, 0)
          .to('.panel-texto', { opacity: 0, y: -16, ease: 'power1.in', duration: 0.35 }, 0)
          .to('.panel-lienzo', { opacity: 0, scale: 1.08, ease: 'power1.in', duration: 0.35 }, 0.45)
      })
      // Móvil: la portada NO se anima (ya viene generada y visible: es lo que mide Lighthouse).
      // Solo una entrada suave del carrusel de áreas, que está por debajo de la primera pantalla.
      mm.add('(max-width: 1023px)', () => {
        gsap.from('.area-panel', { x: 60, duration: 0.8, ease: 'power3.out', stagger: 0.08, scrollTrigger: { trigger: '#areas-lista', start: 'top 80%', once: true } })
      })
      if (INTRO) gsap.from('.portada-in', { y: 24, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, delay: 0.55 })
      introLista()
      return () => { mm.revert(); stAreas.current = null }
    },
    { scope: wrap },
  )

  return (
    <div ref={wrap} className="relative overflow-x-clip lg:grid lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]">
      <div className="min-w-0">
        {/* PORTADA */}
        <section id="portada" aria-labelledby="titular" className="px-4 pb-14 pt-28 sm:px-8 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:pl-[max(2rem,calc((100vw-1320px)/2))] lg:pr-6 lg:pt-32">
          <p className="portada-in mb-4 inline-flex items-center gap-2 rounded-full bg-botella/[.07] px-3 py-1.5 text-sm font-semibold text-botella">
            Cornellà de Llobregat · desde {NEGOCIO.desde}
          </p>
          <h1 id="titular" className="font-display text-[clamp(2.6rem,9.6vw,5.6rem)] font-extrabold leading-[0.95] text-botella">
            <SplitText text="Como en casa de unos amigos de toda la vida" lite={!INTRO} />
          </h1>
          <p className="portada-in mt-5 max-w-[34ch] text-lg text-gris sm:text-xl">
            Medicina y cirugía para perros, gatos, bulldogs y exóticos. Siempre con cita previa.
          </p>
          <BotonesCita className="portada-in mt-7" />
          <a href={NEGOCIO.mapa} target="_blank" rel="noopener" className="portada-in mt-6 inline-flex items-center gap-2.5 text-sm text-gris hover:text-botella">
            <Estrellas nota={NEGOCIO.google.notaNum} className="size-4" />
            <span><strong className="text-botella">{NEGOCIO.google.nota}</strong> en Google · {NEGOCIO.google.resenas} reseñas · consultado el {NEGOCIO.google.fecha}</span>
          </a>
          <figure className="relative mt-10">
            <Foto nombre="equipo-2022" eager prioridad alt="El equipo del Centre Veterinari de Cornellà, con sus uniformes verdes, en la clínica" className="portada-foto aspect-[16/7.5] rounded-[28px] bg-piedra sm:aspect-[16/6]" imgClass="scale-[1.12] origin-top" sizes="(min-width: 1024px) 55vw, 100vw" />
            <figcaption className="mt-2 text-xs text-gris">El equipo de la clínica (foto de su web, 2022).</figcaption>
            <CruzSuave id="m1" className="absolute -right-2 -top-9 size-20 lg:hidden" />
          </figure>
        </section>

        {/* ÁREAS */}
        <section id="areas" aria-labelledby="areas-t" className="bg-crema pb-16 pt-6 lg:pb-24 lg:pt-16">
          <div className="px-4 sm:px-8 lg:pl-[max(2rem,calc((100vw-1320px)/2))]">
            <Eyebrow>La cruz tiene cuatro brazos</Eyebrow>
            <h2 id="areas-t" className="max-w-[16ch] text-[clamp(2rem,6.4vw,3.4rem)] font-extrabold leading-[1] text-botella">Cuatro áreas, cada una con su veterinario</h2>
            {/* Móvil: elegir área con un toque (la cruz gira hacia el área y el carrusel pasa a su tarjeta) */}
            <div className="mt-6 flex items-center gap-4 lg:hidden">
              <CruzSuave id="m2" className="size-12 shrink-0 transition-transform duration-500 ease-out" style={{ transform: `rotate(${activaMovil * -90}deg)` }} />
              <ElegirArea activa={activaMovil} onElegir={elegirMovil} />
            </div>
          </div>
          <div id="areas-lista" ref={lista} role="region" aria-label="Las cuatro áreas (en móvil, desliza o elige arriba)" tabIndex={0} className="snap-row mt-6 flex gap-4 overflow-x-auto scroll-px-4 px-4 pb-4 sm:px-8 lg:mt-0 lg:block lg:overflow-visible lg:pl-[max(2rem,calc((100vw-1320px)/2))] lg:pr-6">
            {AREAS.map((a, i) => (
              <article key={a.id} id={`area-${a.id}`} aria-labelledby={`a-${a.id}`} className={`area-panel w-[84%] shrink-0 rounded-[26px] bg-white p-6 shadow-[0_20px_50px_-30px_rgb(31_58_46/.45)] sm:w-[60%] lg:flex lg:min-h-[58vh] lg:w-auto lg:items-center lg:bg-transparent lg:p-0 lg:shadow-none ${activa === i ? 'is-on' : ''}`}>
                <div className="w-full">
                  <p className="area-in flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-hoja">
                    <span className="grid size-7 place-items-center rounded-full bg-botella text-[0.75rem] text-lima">{i + 1}</span>
                    {a.nombre}
                  </p>
                  <h3 id={`a-${a.id}`} className="area-in mt-3 text-[clamp(1.6rem,4.2vw,2.9rem)] font-extrabold leading-[1.02] text-botella">{a.titular}</h3>
                  <p className="area-in mt-3 max-w-[46ch] text-[1.02rem] leading-relaxed text-tinta/80 lg:text-lg">{a.texto}</p>
                  <div className="area-in mt-5 flex items-center gap-3">
                    <Foto nombre={a.foto} alt={`${a.responsable}, ${a.rol.toLowerCase()}`} className="size-16 shrink-0 rounded-2xl bg-piedra lg:size-20" imgClass="object-top" sizes="80px" />
                    <p className="leading-tight">
                      <strong className="block font-display text-lg text-botella">{a.responsable}</strong>
                      <span className="text-sm text-gris">{a.rol}</span>
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="px-4 text-sm text-gris sm:px-8 lg:pl-[max(2rem,calc((100vw-1320px)/2))]">
            En total, 3 veterinarios: Enric Ferrer lleva Perros y Bulldogs.
          </p>
          {/* Escritorio: tramo de scroll en el que el panel verde llena la pantalla (transición 3D a las cifras) */}
          <div aria-hidden="true" className={`transicion-cifras hidden ${LITE ? '' : 'lg:block'} lg:h-[75vh]`} />
        </section>
      </div>

      {/* Columna de la cruz (solo escritorio): se queda fija mientras pasan portada y áreas */}
      <div className="relative z-10 hidden lg:block">
        <div className="panel-sticky sticky top-0 flex h-screen items-center justify-center">
          <div aria-hidden="true" className="panel-fondo absolute inset-y-[10%] left-[6%] right-[-10%] overflow-hidden rounded-l-[48px] bg-botella">
            <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_70%_42%,rgb(181_211_52/.16),transparent_70%)]" />
          </div>
          <div ref={lienzo} className="panel-lienzo relative h-[min(72vh,640px)] w-full touch-none select-none" style={{ cursor: con3D ? 'grab' : undefined }} aria-hidden="true">
            {con3D ? (
              <Suspense fallback={<CruzSuave id="f1" className="absolute inset-[24%]" />}>
                <Cross3D />
              </Suspense>
            ) : (
              <CruzSuave id="f2" className="absolute inset-[24%]" />
            )}
          </div>
          <div className="panel-texto absolute inset-x-[14%] top-[15%] bottom-[14%] flex flex-col justify-between pointer-events-none">
            <ElegirArea claro activa={activa} onElegir={elegir} className="pointer-events-auto" />
            <p className="font-display text-2xl font-bold text-crema" aria-live="polite">
              {activa >= 0 ? <><span className="text-lima">{activa + 1}/4</span> · {AREAS[activa].nombre}</> : <>Desde {NEGOCIO.desde}</>}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
