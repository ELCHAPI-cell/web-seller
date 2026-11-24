import { useEffect, useState } from 'react'
import { startLenis, scrollToId, LITE, ScrollTrigger } from './motion.js'
import { NEGOCIO } from './data.js'
import { Logo } from './components/Cruz.jsx'
import { IcoWa } from './components/ui.jsx'
import PortadaAreas from './sections/PortadaAreas.jsx'
import { Cifras, Instalaciones, Servicios, Cirugia } from './sections/Clinica.jsx'
import { Club, Peluqueria, Opiniones, Contacto, Pie, BarraMovil } from './sections/Cuidado.jsx'

const NAV = [['areas', 'Áreas'], ['clinica', 'La clínica'], ['servicios', 'Servicios'], ['club', 'Club Salud'], ['contacto', 'Contacto']]

function Cabecera() {
  const [solida, setSolida] = useState(false)
  useEffect(() => {
    const f = () => setSolida(window.scrollY > 24)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  const ir = (e, id) => { e.preventDefault(); scrollToId(id) }
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-[background,box-shadow] duration-300 ${solida ? 'bg-crema/92 shadow-[0_1px_0_rgb(31_58_46/.08)] backdrop-blur' : ''}`}>
      <div className="mx-auto flex h-[68px] max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-8">
        <a href="#portada" onClick={(e) => ir(e, 'portada')} aria-label="Centre Veterinari de Cornellà, inicio"><Logo /></a>
        <nav aria-label="Secciones" className="hidden lg:block">
          <ul className="flex items-center gap-6 text-[0.95rem] font-semibold text-botella">
            {NAV.map(([id, t]) => <li key={id}><a href={`#${id}`} onClick={(e) => ir(e, id)} className="underline-offset-8 hover:underline">{t}</a></li>)}
          </ul>
        </nav>
        <a href={NEGOCIO.wa} target="_blank" rel="noopener" className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-botella px-4 text-sm font-semibold text-crema">
          <IcoWa className="size-4" /><span className="max-[380px]:sr-only">Pedir cita</span>
        </a>
      </div>
    </header>
  )
}

export default function App() {
  useEffect(() => {
    document.documentElement.classList.toggle('ligera', LITE)
    startLenis()
    // Recalcular posiciones cuando cargan fuentes e imágenes (evita saltos en las secciones fijas).
    const r = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(r)
    window.addEventListener('load', r)
    return () => window.removeEventListener('load', r)
  }, [])
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:h-auto focus:w-auto focus:rounded-lg focus:bg-lima focus:px-4 focus:py-2 focus:text-botella">Saltar al contenido</a>
      <Cabecera />
      <main id="main">
        <PortadaAreas />
        <Cifras />
        <Instalaciones />
        <Servicios />
        <Cirugia />
        <Club />
        <Peluqueria />
        <Opiniones />
        <Contacto />
      </main>
      <Pie />
      <BarraMovil />
    </>
  )
}
