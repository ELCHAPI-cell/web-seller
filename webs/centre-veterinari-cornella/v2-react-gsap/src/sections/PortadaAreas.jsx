import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger, cruz, LITE, DESKTOP } from '../motion.js'
import { AREAS, NEGOCIO } from '../data.js'
import SplitText from '../components/SplitText.jsx'
import { CruzPlana } from '../components/Cruz.jsx'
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

export default function PortadaAreas() {
  const wrap = useRef(null)
  const [con3D, setCon3D] = useState(false)
  const [activa, setActiva] = useState(-1)

  useEffect(() => {
    // Se carga después del primer pintado: la portada se ve antes de que llegue el 3D.
    if (!puede3D()) return undefined
    const id = (window.requestIdleCallback || ((f) => setTimeout(f, 300)))(() => setCon3D(true))
    return () => (window.cancelIdleCallback || clearTimeout)(id)
  }, [])

  useGSAP(
    () => {
      if (LITE) return
      const mm = gsap.matchMedia()
      // Escritorio: la cruz se abre al dejar la portada y gira hacia cada área.
      mm.add('(min-width: 1024px)', () => {
        ScrollTrigger.create({
          trigger: '#portada', start: 'top top', end: 'bottom 35%', scrub: true,
          onUpdate: (s) => { cruz.abierto = s.progress },
        })
        ScrollTrigger.create({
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
            y: 50, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.09,
            scrollTrigger: { trigger: el, start: 'top 70%', once: true },
          })
        })
        gsap.to('.portada-foto img', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '#portada', start: 'top top', end: 'bottom top', scrub: true } })
      })
      // Móvil: solo entradas suaves (sin fijar secciones); el carrusel de áreas es nativo con el dedo.
      mm.add('(max-width: 1023px)', () => {
        gsap.from('.portada-foto', { clipPath: 'inset(12% 8% 12% 8% round 28px)', duration: 1.2, ease: 'power3.out', delay: 0.5 })
        gsap.from('.area-panel', { x: 60, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08, scrollTrigger: { trigger: '#areas-lista', start: 'top 80%', once: true } })
      })
      gsap.from('.portada-in', { y: 24, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, delay: 0.55 })
      return () => mm.revert()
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
            <SplitText text="Como en casa de unos amigos de toda la vida" lite={LITE} />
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
            <Foto nombre="equipo-2022" eager alt="El equipo del Centre Veterinari de Cornellà, con sus uniformes verdes, en la clínica" className="portada-foto aspect-[16/7.5] rounded-[28px] bg-piedra sm:aspect-[16/6]" imgClass="scale-[1.12] origin-top" sizes="(min-width: 1024px) 55vw, 100vw" />
            <figcaption className="mt-2 text-xs text-gris">El equipo de la clínica (foto de su web, 2022).</figcaption>
            <CruzPlana id="m1" className="absolute -right-2 -top-8 size-20 drop-shadow-xl lg:hidden" />
          </figure>
        </section>

        {/* ÁREAS */}
        <section id="areas" aria-labelledby="areas-t" className="bg-crema pb-16 pt-6 lg:pb-[30vh]">
          <div className="px-4 sm:px-8 lg:pl-[max(2rem,calc((100vw-1320px)/2))]">
            <Eyebrow>La cruz tiene cuatro brazos</Eyebrow>
            <h2 id="areas-t" className="max-w-[16ch] text-[clamp(2rem,6.4vw,3.4rem)] font-extrabold leading-[1] text-botella">Cuatro áreas, cada una con su veterinario</h2>
          </div>
          <div id="areas-lista" role="region" aria-label="Las cuatro áreas (en móvil, desliza o usa las flechas)" tabIndex={0} className="snap-row mt-8 flex gap-4 overflow-x-auto scroll-px-4 px-4 pb-4 sm:px-8 lg:mt-0 lg:block lg:overflow-visible lg:pl-[max(2rem,calc((100vw-1320px)/2))] lg:pr-6">
            {AREAS.map((a, i) => (
              <article key={a.id} aria-labelledby={`a-${a.id}`} className={`area-panel w-[84%] shrink-0 rounded-[26px] bg-white p-6 shadow-[0_20px_50px_-30px_rgb(31_58_46/.45)] sm:w-[60%] lg:flex lg:min-h-[78vh] lg:w-auto lg:items-center lg:bg-transparent lg:p-0 lg:shadow-none ${activa === i ? 'is-on' : ''}`}>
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
        </section>
      </div>

      {/* Columna de la cruz (solo escritorio): se queda fija mientras pasan portada y áreas */}
      <div className="relative hidden lg:block" aria-hidden="true">
        <div className="sticky top-0 flex h-screen items-center justify-center">
          <div className="absolute inset-y-[10%] left-[6%] right-[-10%] rounded-l-[48px] bg-botella" />
          <div className="absolute inset-y-[10%] left-[6%] right-[-10%] rounded-l-[48px] rayas opacity-30" />
          <div className="relative h-[min(72vh,640px)] w-full">
            {con3D ? (
              <Suspense fallback={<CruzPlana id="f1" className="absolute inset-[22%]" />}>
                <Cross3D />
              </Suspense>
            ) : (
              <CruzPlana id="f2" className="absolute inset-[22%]" />
            )}
          </div>
          <p className="absolute bottom-[14%] left-[14%] font-display text-2xl font-bold text-crema">
            {activa >= 0 ? <><span className="text-lima">{activa + 1}/4</span> · {AREAS[activa].nombre}</> : <>Desde {NEGOCIO.desde}</>}
          </p>
        </div>
      </div>
    </div>
  )
}
