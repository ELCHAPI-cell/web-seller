/*
 * Basado en React Bits — ScrollVelocity (src/tailwind/TextAnimations/ScrollVelocity), © 2026 David Haz,
 * MIT + Commons Clause. El original usa la librería `motion`; aquí se reescribe con GSAP y la velocidad de Lenis.
 * Se mantiene la idea: una cinta de texto que avanza sola y acelera (y cambia de sentido) con el scroll.
 * Adaptación: especialidades reales de la clínica, velocidad base baja (28 px/s), aceleración suave y con tope,
 * máscara de desvanecido en los bordes. Versión ligera: cinta quieta y legible (envuelve en varias líneas).
 */
import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { scrollVelocity } from '../motion.js'

export default function ScrollVelocity({ items, lite = false, className = '', speed = 28 }) {
  const track = useRef(null)
  useGSAP(
    () => {
      if (lite || !track.current) return undefined
      const el = track.current
      let x = 0
      let dir = -1
      const half = () => el.scrollWidth / 2
      const tick = (_, dt) => {
        const v = scrollVelocity.current // px/s de Lenis (0 si no hay scroll)
        if (Math.abs(v) > 5) dir = v > 0 ? -1 : 1
        const boost = Math.min(Math.abs(v) * 0.12, 260)
        x += dir * (speed + boost) * (dt / 1000)
        const w = half()
        if (x <= -w) x += w
        if (x > 0) x -= w
        el.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`
      }
      gsap.ticker.add(tick)
      return () => gsap.ticker.remove(tick)
    },
    { dependencies: [lite] },
  )

  if (lite) {
    return <p className={`flex flex-wrap gap-x-5 gap-y-1 ${className}`}>{items.map((t) => <span key={t}>{t}</span>)}</p>
  }
  const row = items.map((t, i) => (
    <span key={i} className="flex items-center gap-6 pr-6">
      {t}
      <svg aria-hidden="true" viewBox="0 0 10 10" className="size-[0.45em] fill-current opacity-60"><path d="M3.5 0h3v3.5H10v3H6.5V10h-3V6.5H0v-3h3.5z" /></svg>
    </span>
  ))
  return (
    <div className={`overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] ${className}`}>
      <p className="sr-only-text">{items.join(', ')}</p>
      <div ref={track} aria-hidden="true" className="flex w-max whitespace-nowrap will-change-transform">
        {row}
        {row}
      </div>
    </div>
  )
}
