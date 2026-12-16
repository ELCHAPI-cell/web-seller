import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, LITE } from '../motion.js'
import { NEGOCIO, ESTANCIAS, SERVICIOS, CINTA, CIRUGIA, FINANCIACION } from '../data.js'
import CountUp from '../components/CountUp.jsx'
import ScrollVelocity from '../components/ScrollVelocity.jsx'
import { Eyebrow, Foto, IcoCheck, Pendiente } from '../components/ui.jsx'

export function Cifras() {
  const sec = useRef(null)
  useGSAP(
    () => {
      if (LITE) return
      // Móvil: la franja entra inclinada en perspectiva y se endereza con el scroll (versión ligera de la
      // transición 3D; en escritorio la hace el panel de la cruz, que crece hasta llenar la pantalla).
      const mm = gsap.matchMedia()
      mm.add('(max-width: 1023px)', () => {
        gsap.fromTo(sec.current, { rotateX: 16, y: 30, transformPerspective: 900, transformOrigin: '50% 0%' },
          { rotateX: 0, y: 0, ease: 'none', scrollTrigger: { trigger: sec.current, start: 'top bottom', end: 'top 45%', scrub: 0.4 } })
      })
      return () => mm.revert()
    },
    { scope: sec },
  )
  const items = [
    { n: <span>{NEGOCIO.desde}</span>, t: 'abrió la clínica en Cornellà' },
    { n: <CountUp to={3} lite={LITE} />, t: 'veterinarios, cada uno con su área' },
    { n: <><CountUp to={49} lite={LITE} /> h</>, t: 'abierta cada semana, con cita previa' },
    { n: <CountUp to={NEGOCIO.google.notaNum} decimals={1} lite={LITE} />, t: `en Google · ${NEGOCIO.google.resenas} reseñas (${NEGOCIO.google.fecha})` },
  ]
  return (
    <section ref={sec} aria-label="La clínica en cifras" className="relative overflow-hidden bg-botella px-4 py-16 text-crema sm:px-8 lg:py-24">
      <div className="rayas pointer-events-none absolute inset-0 opacity-[.06]" />
      <dl className="relative mx-auto grid max-w-[1320px] grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
        {items.map((it, i) => (
          <div key={i} className="border-t border-crema/20 pt-4">
            <dt className="sr-only-text">{it.t}</dt>
            <dd>
              <span className="block font-display text-[clamp(2.8rem,9vw,5.2rem)] font-extrabold leading-none text-lima">{it.n}</span>
              <span className="mt-2 block text-[0.95rem] text-crema/80" aria-hidden="true">{it.t}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export function Instalaciones() {
  const sec = useRef(null)
  const track = useRef(null)
  useGSAP(
    () => {
      if (LITE) return
      const mm = gsap.matchMedia()
      // TRANSICIÓN 3D «pasillo»: cada foto gira en perspectiva según lo lejos que esté del centro de la
      // pantalla (entra mirando hacia el centro, queda de frente en medio y sale girada), como al recorrer la clínica.
      const pasillo = (grados, fondo) => () => {
        const mitad = window.innerWidth / 2
        track.current.querySelectorAll('.estancia').forEach((li) => {
          const r = li.getBoundingClientRect()
          const c = gsap.utils.clamp(-1.4, 1.4, (r.left + r.width / 2 - mitad) / mitad)
          gsap.set(li, { rotateY: -c * grados, z: -Math.abs(c) * fondo, transformPerspective: 1200, transformOrigin: c > 0 ? '0% 50%' : '100% 50%' })
        })
      }
      // Escritorio: la sección se queda fija y las estancias pasan en horizontal con el scroll.
      mm.add('(min-width: 1024px)', () => {
        const dist = () => track.current.scrollWidth - window.innerWidth + 64
        const p = pasillo(32, 160)
        gsap.to(track.current, {
          x: () => -dist(), ease: 'none', onUpdate: p,
          scrollTrigger: { trigger: sec.current, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1, onRefresh: p },
        })
        p()
      })
      // Móvil: el mismo efecto, más suave, al deslizar el carrusel con el dedo.
      mm.add('(max-width: 1023px)', () => {
        gsap.from('.estancia', { y: 30, duration: 0.7, stagger: 0.06, ease: 'power2.out', scrollTrigger: { trigger: track.current, start: 'top 85%', once: true } })
        const p = pasillo(18, 60)
        track.current.addEventListener('scroll', p, { passive: true })
        p()
        return () => track.current?.removeEventListener('scroll', p)
      })
      return () => mm.revert()
    },
    { scope: sec },
  )
  return (
    <section id="clinica" ref={sec} aria-labelledby="clinica-t" className="overflow-hidden bg-crema py-16 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-0">
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-8">
        <Eyebrow>La clínica por dentro</Eyebrow>
        <h2 id="clinica-t" className="max-w-[20ch] text-[clamp(2rem,6.4vw,3.4rem)] font-extrabold leading-[1] text-botella">Ocho espacios, de la recepción al quirófano</h2>
      </div>
      <ul ref={track} tabIndex={0} aria-label="Fotos de las estancias de la clínica" className={`snap-row mt-8 flex gap-4 overflow-x-auto scroll-px-4 px-4 pb-2 sm:px-8 lg:pl-[max(2rem,calc((100vw-1320px)/2))] lg:pr-16 ${LITE ? '' : 'lg:w-max lg:overflow-visible'}`}>
        {ESTANCIAS.map((e, i) => (
          <li key={e.foto} className="estancia w-[78%] shrink-0 sm:w-[46%] lg:w-[min(34vw,520px)]">
            <figure>
              <Foto nombre={e.foto} alt={`${e.nombre} del Centre Veterinari de Cornellà`} className={`rounded-[22px] bg-piedra ${e.foto === 'laboratorio' ? 'aspect-[4/3] lg:aspect-[4/3]' : 'aspect-[4/3]'}`} imgClass={e.foto === 'laboratorio' ? 'object-[50%_30%]' : ''} sizes="(min-width: 1024px) 34vw, 80vw" />
              <figcaption className="mt-3 flex items-baseline gap-3">
                <span className="font-display text-sm font-bold text-hoja">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-display text-xl font-bold text-botella">{e.nombre}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <p className="mx-auto mt-6 w-full max-w-[1320px] px-4 text-sm text-gris sm:px-8">
        Fotos de la web de la clínica (2015). <Pendiente>PENDIENTE CLIENTE: confirmar que el local sigue igual</Pendiente>
      </p>
    </section>
  )
}

export function Servicios() {
  const sec = useRef(null)
  useGSAP(
    () => {
      if (LITE) return
      gsap.from('.serv-grupo', { y: 40, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, scrollTrigger: { trigger: '.serv-grid', start: 'top 80%', once: true } })
    },
    { scope: sec },
  )
  return (
    <section id="servicios" ref={sec} aria-labelledby="serv-t" className="bg-white py-16 lg:py-28">
      <ScrollVelocity items={CINTA} lite={LITE} className="font-display text-[clamp(1.8rem,6vw,4rem)] font-extrabold text-botella/90" />
      <div className="mx-auto mt-12 max-w-[1320px] px-4 sm:px-8">
        <div className="lg:grid lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <Eyebrow>Servicios médicos</Eyebrow>
            <h2 id="serv-t" className="max-w-[14ch] text-[clamp(2rem,6.4vw,3.4rem)] font-extrabold leading-[1] text-botella">Lo que hacemos en la clínica</h2>
            <p className="mt-4 max-w-[38ch] text-gris">Laboratorio, radiología y ecografía en el propio centro: muchas pruebas se hacen el mismo día.</p>
          </div>
          <div className="serv-grid mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-0">
            {SERVICIOS.map((g) => (
              <div key={g.grupo} className="serv-grupo border-t-2 border-botella pt-4">
                <h3 className="text-2xl font-bold text-botella">{g.grupo}</h3>
                <ul className="mt-3 space-y-2.5">
                  {g.items.map((s) => (
                    <li key={s} className="flex gap-2.5 text-tinta/85">
                      <svg aria-hidden="true" viewBox="0 0 10 10" className="mt-[0.45em] size-2.5 shrink-0 fill-logo"><path d="M3.5 0h3v3.5H10v3H6.5V10h-3V6.5H0v-3h3.5z" /></svg>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Cirugia() {
  const sec = useRef(null)
  useGSAP(
    () => {
      if (LITE) return
      // Cada punto de la lista se "marca" según se baja (scrub ligado al scroll).
      const tl = gsap.timeline({ scrollTrigger: { trigger: '.cir-lista', start: 'top 75%', end: 'bottom 55%', scrub: 0.5 } })
      gsap.utils.toArray('.cir-item').forEach((li, i) => {
        tl.fromTo(li.querySelector('.cir-check'), { scale: 0, rotate: -40 }, { scale: 1, rotate: 0, ease: 'back.out(2)', duration: 0.5 }, i * 0.45)
          .fromTo(li.querySelector('.cir-txt'), { x: -10 }, { x: 0, duration: 0.4 }, i * 0.45)
      })
    },
    { scope: sec },
  )
  return (
    <section ref={sec} aria-labelledby="cir-t" className="bg-crema px-4 py-16 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-start">
        <div>
          <Eyebrow>Si hay que operar</Eyebrow>
          <h2 id="cir-t" className="max-w-[16ch] text-[clamp(2rem,6.4vw,3.4rem)] font-extrabold leading-[1] text-botella">Cirugía con todas las garantías</h2>
          <ul className="cir-lista mt-8 space-y-3">
            {CIRUGIA.map((c) => (
              <li key={c} className="cir-item flex items-center gap-3.5 rounded-2xl bg-white px-4 py-3.5 shadow-[0_10px_30px_-24px_rgb(31_58_46/.6)]">
                <span className="cir-check grid size-8 shrink-0 place-items-center rounded-full bg-botella text-lima"><IcoCheck className="size-4" /></span>
                <span className="cir-txt font-medium text-tinta">{c}</span>
              </li>
            ))}
          </ul>
        </div>
        <aside aria-labelledby="fin-t" className="relative overflow-hidden rounded-[28px] bg-botella p-7 text-crema lg:sticky lg:top-28 lg:p-10">
          <div className="rayas pointer-events-none absolute inset-0 opacity-[.07]" />
          <Foto nombre="quirofano" alt="Cirugía en el quirófano de la clínica" className="relative -mx-7 -mt-7 mb-6 aspect-[16/9] lg:-mx-10 lg:-mt-10" sizes="(min-width: 1024px) 40vw, 100vw" />
          <h3 id="fin-t" className="relative text-3xl font-extrabold">Financiación para clientes</h3>
          <p className="relative mt-3 text-crema/85">Para lo que no puede esperar: una fractura, una esterilización o una higiene dental bajo anestesia.</p>
          <dl className="relative mt-6 grid grid-cols-2 gap-4">
            <div><dt className="text-sm text-lima">Plazos</dt><dd className="font-display text-2xl font-bold">{FINANCIACION.plazos}</dd></div>
            <div><dt className="text-sm text-lima">Importe</dt><dd className="font-display text-2xl font-bold">{FINANCIACION.importes}</dd></div>
          </dl>
          <p className="relative mt-5 text-sm text-crema/70">Se necesita: {FINANCIACION.requisitos}. Interés fijo; te lo explicamos en la clínica.</p>
        </aside>
      </div>
    </section>
  )
}
