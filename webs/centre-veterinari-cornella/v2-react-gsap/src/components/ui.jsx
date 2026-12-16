import { NEGOCIO } from '../data.js'
import { foto } from '../fotos.js'

const I = ({ d, className = 'size-5', fill = false }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill={fill ? 'currentColor' : 'none'} stroke={fill ? 'none' : 'currentColor'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
)
export const IcoTel = (p) => <I {...p} d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
export const IcoWa = (p) => <I {...p} fill d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3z" />
export const IcoPin = (p) => <I {...p} d="M12 22s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12zm0-9.5A2.5 2.5 0 1 0 12 7.5a2.5 2.5 0 0 0 0 5z" />
export const IcoFlecha = (p) => <I {...p} d="M5 12h14M13 6l6 6-6 6" />
export const IcoCheck = (p) => <I {...p} d="M4 12.5l5 5L20 6.5" />
export const IcoMail = (p) => <I {...p} d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm-1 1 9 7 9-7" />
export const IcoCoche = (p) => <I {...p} d="M5 17h14M6 17v2m12-2v2M4 13l2-6h12l2 6v4H4zM7.5 14.5h.01M16.5 14.5h.01" />

export function Pendiente({ children }) {
  return <mark className="pendiente">[{children}]</mark>
}

export function Foto({ nombre, alt, className = '', sizes = '(min-width: 1024px) 50vw, 100vw', eager = false, prioridad = false, imgClass = '' }) {
  const f = foto(nombre)
  return (
    <span className={`block overflow-hidden ${className}`}>
      <img src={f.src} srcSet={f.srcSet} sizes={f.srcSet ? sizes : undefined} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={prioridad ? 'high' : undefined} decoding="async" className={`h-full w-full object-cover ${imgClass}`} />
    </span>
  )
}

export function BotonesCita({ oscuro = false, className = '' }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a href={NEGOCIO.wa} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-botella px-5 font-semibold text-crema shadow-[0_8px_24px_-10px_rgb(31_58_46/.7)] transition hover:bg-botella-2 data-[o=1]:bg-lima data-[o=1]:text-botella" data-o={oscuro ? 1 : 0}>
        <IcoWa className="size-5" /> Cita por WhatsApp
      </a>
      <a href={`tel:${NEGOCIO.tel}`} className={`inline-flex min-h-12 items-center gap-2 rounded-full border-2 px-5 font-semibold transition ${oscuro ? 'border-crema/40 text-crema hover:border-lima' : 'border-botella/25 text-botella hover:border-botella'}`}>
        <IcoTel className="size-5" /> {NEGOCIO.telefono}
      </a>
    </div>
  )
}

export function Estrellas({ nota, className = 'size-5' }) {
  const pct = (nota / 5) * 100
  return (
    <span className="relative inline-flex" aria-hidden="true">
      <span className="flex text-botella/20">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className={className} />)}</span>
      <span className="absolute inset-0 flex overflow-hidden text-[#e3a01b]" style={{ width: `${pct}%` }}>{[0, 1, 2, 3, 4].map((i) => <Star key={i} className={`${className} shrink-0`} />)}</span>
    </span>
  )
}
const Star = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.2 6.6L12 17.3l-5.8 3.2 1.2-6.6L2.5 9.3l6.6-.8z" /></svg>
)

export function Eyebrow({ children, claro = false }) {
  return <p className={`mb-3 text-[0.78rem] font-bold uppercase tracking-[0.16em] ${claro ? 'text-lima' : 'text-hoja'}`}>{children}</p>
}
