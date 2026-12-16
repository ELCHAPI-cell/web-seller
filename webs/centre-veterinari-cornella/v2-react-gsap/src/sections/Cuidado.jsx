import { useEffect, useState } from 'react'
import { LITE } from '../motion.js'
import { CLUB, NEGOCIO, HORARIO, REDES } from '../data.js'
import ScrollStack, { ScrollStackItem } from '../components/ScrollStack.jsx'
import { Eyebrow, Foto, IcoCheck, IcoCoche, IcoMail, IcoPin, IcoTel, IcoWa, Pendiente, Estrellas, BotonesCita } from '../components/ui.jsx'

function Tarjeta({ p, i }) {
  const oscura = i % 2 === 1
  return (
    <div className={`flex h-full flex-col gap-5 sm:flex-row sm:gap-10 ${oscura ? 'text-crema' : 'text-tinta'}`}>
      <div className="sm:w-[40%]">
        <p className={`font-display text-sm font-bold ${oscura ? 'text-lima' : 'text-hoja'}`}>Club Salud · {String(i + 1).padStart(2, '0')}</p>
        <h3 className={`mt-1 text-[clamp(1.7rem,5vw,2.6rem)] font-extrabold leading-none ${oscura ? 'text-crema' : 'text-botella'}`}>{p.nombre}</h3>
        <p className={`mt-2 text-sm ${oscura ? 'text-crema/75' : 'text-gris'}`}>{p.para}</p>
      </div>
      <div className="sm:flex-1">
        <ul className="space-y-2">
          {p.incluye.map((x) => (
            <li key={x} className="flex gap-2.5"><IcoCheck className={`mt-0.5 size-5 shrink-0 ${oscura ? 'text-lima' : 'text-hoja'}`} />{x}</li>
          ))}
        </ul>
        <p className={`mt-4 text-sm ${oscura ? 'text-crema/75' : 'text-gris'}`}>{p.extra}</p>
      </div>
    </div>
  )
}

export function Club() {
  const [ancho, setAncho] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1440))
  useEffect(() => {
    const f = () => setAncho(window.innerWidth)
    window.addEventListener('resize', f)
    return () => window.removeEventListener('resize', f)
  }, [])
  const movil = ancho < 1024
  return (
    <section id="club" aria-labelledby="club-t" className="bg-piedra px-4 pt-16 sm:px-8 lg:pt-28">
      <div className="mx-auto max-w-[1100px]">
        <Eyebrow>Planes de salud mensuales</Eyebrow>
        <h2 id="club-t" className="max-w-[18ch] text-[clamp(2rem,6.4vw,3.4rem)] font-extrabold leading-[1] text-botella">Club Salud: prevención, visitas y descuentos por una cuota al mes</h2>
        <p className="mt-4 max-w-[52ch] text-gris">
          Cuota según el plan: te la damos en una cita informativa gratuita. <Pendiente>POR VERIFICAR: cuotas vigentes (la única publicada es de 2022)</Pendiente>
        </p>
        {LITE ? (
          <div className="mt-10 grid gap-5 pb-16">
            {CLUB.map((p, i) => (
              <div key={p.nombre} className={`rounded-[28px] p-6 sm:p-10 ${i % 2 ? 'bg-botella' : 'bg-white'}`}><Tarjeta p={p} i={i} /></div>
            ))}
          </div>
        ) : (
          <ScrollStack useWindowScroll itemDistance={movil ? 40 : 90} itemStackDistance={movil ? 14 : 26} stackPosition={movil ? '14%' : '18%'} itemScale={0.04} baseScale={0.86} dimAmount={0.12} holdDistance={movil ? 60 : 140} className="mt-10">
            {CLUB.map((p, i) => (
              <ScrollStackItem key={p.nombre} itemClassName={i % 2 ? 'bg-botella' : 'bg-white'}>
                <Tarjeta p={p} i={i} />
              </ScrollStackItem>
            ))}
          </ScrollStack>
        )}
        <div className="flex flex-wrap items-center gap-4 pb-8 pt-6">
          <a href={NEGOCIO.wa} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-botella px-5 font-semibold text-crema hover:bg-botella-2"><IcoWa /> Pedir cita informativa gratuita</a>
          <p className="max-w-[46ch] text-sm text-gris">Club Salud y la tarjeta VIP Virtual de la tienda son programas distintos: o uno u otro.</p>
        </div>
        <div className="mb-16 rounded-2xl border-2 border-dashed border-botella/25 p-5 lg:mb-28">
          <p className="font-display text-xl font-bold text-botella">¿Llega un cachorro a casa?</p>
          <p className="mt-1 text-tinta/80">Pack Cachorro: servicios y productos de salud y prevención hasta los 7 meses. Pide cita para informarte.</p>
        </div>
      </div>
    </section>
  )
}

export function Peluqueria() {
  return (
    <section id="peluqueria" aria-labelledby="pelu-t" className="bg-crema px-4 py-16 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="grid grid-cols-5 gap-3">
          <Foto nombre="peluqueria" alt="Peluquería de la clínica con un perro en la mesa" className="col-span-3 aspect-[3/4] rounded-[24px] bg-piedra" sizes="(min-width:1024px) 30vw, 60vw" />
          <div className="col-span-2 grid gap-3">
            <Foto nombre="peluqueria-bulldog" alt="Secado de un bulldog en la peluquería" className="aspect-square rounded-[24px] bg-piedra" sizes="(min-width:1024px) 20vw, 40vw" />
            <Foto nombre="tienda" alt="La tienda de la clínica" className="aspect-square rounded-[24px] bg-piedra" sizes="(min-width:1024px) 20vw, 40vw" />
          </div>
        </div>
        <div>
          <Eyebrow>Peluquería y tienda</Eyebrow>
          <h2 id="pelu-t" className="max-w-[16ch] text-[clamp(2rem,6.4vw,3.4rem)] font-extrabold leading-[1] text-botella">Peluquería desde 1990, en la misma clínica</h2>
          <p className="mt-5 text-lg text-tinta/80">Cortes de paseo y de exposición, y adaptación de raza para mestizos. Cuidado especial de los pliegues y la piel del bulldog, y peluquería felina para persas, himalayos y angoras. También conejos de angora.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-5">
              <h3 className="text-xl font-bold text-botella">Tienda</h3>
              <p className="mt-1 text-sm text-gris">Alimentación, accesorios y casi todos los productos y medicamentos. También online en <a className="font-semibold text-hoja underline" href="https://www.vetselection.es" target="_blank" rel="noopener">vetselection.es</a>.</p>
            </div>
            <div className="rounded-2xl bg-botella p-5 text-crema">
              <h3 className="text-xl font-bold">VIP Virtual</h3>
              <p className="mt-1 text-sm text-crema/80">Gratis para clientes: el <strong className="text-lima">5 %</strong> de cada compra en tienda queda como saldo para la siguiente.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Opiniones() {
  return (
    <section aria-labelledby="op-t" className="bg-white px-4 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto flex max-w-[1100px] flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <Eyebrow>Lo que dicen en Google</Eyebrow>
          <h2 id="op-t" className="sr-only-text">Valoración en Google</h2>
          <p className="flex items-end gap-4">
            <span className="font-display text-[clamp(5rem,18vw,9rem)] font-extrabold leading-[0.8] text-botella">{NEGOCIO.google.nota}</span>
            <span className="pb-2"><Estrellas nota={NEGOCIO.google.notaNum} className="size-6" /><span className="mt-1 block text-gris">{NEGOCIO.google.resenas} reseñas</span></span>
          </p>
          <p className="mt-3 text-sm text-gris">Nota de Google Maps consultada el {NEGOCIO.google.fecha}.</p>
        </div>
        <a href={NEGOCIO.mapa} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-botella px-6 font-semibold text-botella hover:bg-botella hover:text-crema">Leer las reseñas en Google</a>
      </div>
    </section>
  )
}

export function Contacto() {
  // "Hoy" se calcula en el navegador (no al generar la página, que lo dejaría fijo en el día del build).
  const [hoy, setHoy] = useState(-1)
  useEffect(() => setHoy(new Date().getDay()), [])
  const [mapa, setMapa] = useState(false)
  return (
    <section id="contacto" aria-labelledby="con-t" className="bg-botella px-4 py-16 text-crema sm:px-8 lg:py-28">
      <div className="mx-auto max-w-[1320px]">
        <Eyebrow claro>Cita previa</Eyebrow>
        <h2 id="con-t" className="max-w-[18ch] text-[clamp(2rem,6.4vw,3.6rem)] font-extrabold leading-[1]">Llámanos o escríbenos por WhatsApp</h2>
        <BotonesCita oscuro className="mt-7" />
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h3 className="text-2xl font-bold">Horario</h3>
            <table className="mt-4 w-full max-w-md text-left">
              <caption className="sr-only-text">Horario de la clínica</caption>
              <tbody>
                {HORARIO.map((h) => (
                  <tr key={h.dia} className={`border-b border-crema/15 ${h.n === hoy ? 'text-lima' : ''}`}>
                    <th scope="row" className="py-2.5 pr-4 font-semibold">{h.dia}{h.n === hoy && <span className="ml-2 rounded-full bg-lima px-2 py-0.5 text-xs font-bold text-botella">hoy</span>}</th>
                    <td className="py-2.5 tabular-nums">{h.tramos.length ? h.tramos.join(' · ') : 'Cerrado'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-sm text-crema/80"><strong className="text-crema">Agosto:</strong> lunes a viernes 10:00 – 14:00 y 17:00 – 21:00. Sábados de agosto: <Pendiente>POR VERIFICAR</Pendiente></p>
            <p className="mt-2 text-sm text-crema/80"><strong className="text-crema">Sala de espera solo para gatos:</strong> lunes, miércoles y viernes por la mañana; martes y jueves por la tarde.</p>
          </div>
          <div className="grid gap-5">
            <ul className="grid gap-3 text-[1.02rem]">
              <li className="flex gap-3"><IcoPin className="mt-0.5 size-5 shrink-0 text-lima" /><span>{NEGOCIO.direccion}, {NEGOCIO.cp} {NEGOCIO.ciudad}</span></li>
              <li className="flex gap-3"><IcoCoche className="mt-0.5 size-5 shrink-0 text-lima" /><span>Parking para clientes</span></li>
              <li className="flex gap-3"><IcoTel className="mt-0.5 size-5 shrink-0 text-lima" /><a className="underline-offset-4 hover:underline" href={`tel:${NEGOCIO.tel}`}>{NEGOCIO.telefono}</a></li>
              <li className="flex gap-3"><IcoWa className="mt-0.5 size-5 shrink-0 text-lima" /><a className="underline-offset-4 hover:underline" href={NEGOCIO.wa} target="_blank" rel="noopener">WhatsApp {NEGOCIO.whatsapp}</a></li>
              <li className="flex gap-3"><IcoMail className="mt-0.5 size-5 shrink-0 text-lima" /><a className="break-all underline-offset-4 hover:underline" href={`mailto:${NEGOCIO.email}`}>{NEGOCIO.email}</a></li>
            </ul>
            <div className="overflow-hidden rounded-[24px] bg-botella-2">
              {mapa ? (
                <iframe title="Mapa: Centre Veterinari de Cornellà" src={NEGOCIO.mapaEmbed} className="aspect-[16/10] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              ) : (
                <div className="relative grid aspect-[16/10] place-items-center p-6 text-center">
                  <svg aria-hidden="true" viewBox="0 0 400 250" className="absolute inset-0 h-full w-full opacity-25"><g stroke="#b5d334" strokeWidth="10" fill="none" strokeLinecap="round"><path d="M-10 60 L410 110" /><path d="M120 -10 L170 260" /><path d="M-10 190 L410 170" /><path d="M300 -10 L260 260" /></g></svg>
                  <div className="relative">
                    <button type="button" onClick={() => setMapa(true)} className="rounded-full bg-lima px-5 py-3 font-semibold text-botella">Cargar mapa interactivo</button>
                    <p className="mt-3 text-xs text-crema/70">Se carga Google Maps solo si lo pides.</p>
                  </div>
                </div>
              )}
            </div>
            <div className="flex flex-wrap gap-4 text-sm">
              <a href={NEGOCIO.ruta} target="_blank" rel="noopener" className="font-semibold text-lima underline underline-offset-4">Cómo llegar</a>
              <a href={NEGOCIO.mapa} target="_blank" rel="noopener" className="font-semibold text-lima underline underline-offset-4">Ver en Google Maps</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Pie() {
  return (
    <footer className="bg-tinta px-4 pb-28 pt-12 text-sm text-crema/70 sm:px-8 lg:pb-12">
      <div className="mx-auto grid max-w-[1320px] gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="font-display text-lg font-bold text-crema">Centre Veterinari de Cornellà</p>
          <p className="mt-1">Medicina y cirugía para tu mascota desde {NEGOCIO.desde} · Atención en catalán y castellano · Pago con tarjeta</p>
          <ul className="mt-3 flex flex-wrap gap-4">
            {REDES.map((r) => <li key={r.nombre}><a className="text-crema underline-offset-4 hover:underline" href={r.url} target="_blank" rel="noopener">{r.nombre}</a></li>)}
          </ul>
          <p className="mt-4"><Pendiente>PENDIENTE CLIENTE: logo en vector (la cruz es una interpretación)</Pendiente> <Pendiente>PENDIENTE CLIENTE: aviso legal, privacidad y cookies</Pendiente></p>
        </div>
        <p className="max-w-[44ch] rounded-xl border border-crema/20 p-3 text-xs">Propuesta privada de rediseño (muestra, no publicada). Datos tomados de veterinario.es y Google Maps el 24/11/2026.</p>
      </div>
    </footer>
  )
}

export function BarraMovil() {
  const [ver, setVer] = useState(false)
  useEffect(() => {
    const portada = document.getElementById('portada')
    const contacto = document.getElementById('contacto')
    if (!portada || !contacto) return undefined
    let pasada = false, enContacto = false
    const io = new IntersectionObserver((ents) => {
      ents.forEach((e) => {
        if (e.target === portada) pasada = !e.isIntersecting && e.boundingClientRect.top < 0
        if (e.target === contacto) enContacto = e.isIntersecting
      })
      setVer(pasada && !enContacto)
    })
    io.observe(portada); io.observe(contacto)
    return () => io.disconnect()
  }, [])
  return (
    <div className={`fixed inset-x-3 bottom-3 z-40 grid grid-cols-2 gap-2 rounded-full bg-botella p-1.5 shadow-2xl transition duration-300 lg:hidden ${ver ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-24 opacity-0'}`} aria-hidden={!ver}>
      <a href={NEGOCIO.wa} target="_blank" rel="noopener" tabIndex={ver ? 0 : -1} className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-lima font-semibold text-botella"><IcoWa /> WhatsApp</a>
      <a href={`tel:${NEGOCIO.tel}`} tabIndex={ver ? 0 : -1} className="flex min-h-12 items-center justify-center gap-2 rounded-full font-semibold text-crema"><IcoTel /> Llamar</a>
    </div>
  )
}
