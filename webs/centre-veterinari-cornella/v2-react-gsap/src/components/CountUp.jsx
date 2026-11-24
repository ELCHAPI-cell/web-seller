/*
 * Basado en React Bits — CountUp (src/tailwind/TextAnimations/CountUp), © 2026 David Haz, MIT + Commons Clause.
 * El original anima con la librería `motion`; aquí se reescribe con GSAP + ScrollTrigger para no añadir
 * otra librería (~35 KB) solo para contar números. Se mantiene la idea: cuenta al entrar en pantalla, una vez.
 * Adaptación: formato español (coma decimal, punto de miles), lector de pantalla lee el número final.
 */
import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const fmt = (v, decimals) =>
  new Intl.NumberFormat('es-ES', { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: v >= 10000 }).format(v)

export default function CountUp({ to, from = 0, decimals = 0, duration = 1.6, lite = false, className = '' }) {
  const ref = useRef(null)
  useGSAP(
    () => {
      if (lite || !ref.current) return
      const o = { v: from }
      gsap.to(o, {
        v: to,
        duration,
        ease: 'power2.out',
        scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
        onUpdate: () => { if (ref.current) ref.current.textContent = fmt(o.v, decimals) },
      })
      ref.current.textContent = fmt(from, decimals)
    },
    { dependencies: [to, lite] },
  )
  return (
    <span className={className}>
      <span className="sr-only-text">{fmt(to, decimals)}</span>
      <span ref={ref} aria-hidden="true">{fmt(to, decimals)}</span>
    </span>
  )
}
