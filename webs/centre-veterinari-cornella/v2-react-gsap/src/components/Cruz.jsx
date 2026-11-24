// Cruz plana (SVG): misma forma y verdes que la cruz 3D. Se usa en el logo, en móvil y en la versión ligera.
// Interpretación del logo de la clínica (JPG de 80 px de alto) → [PENDIENTE CLIENTE: logo en vector].
const P = 'M38 6h24a6 6 0 0 1 6 6v20h20a6 6 0 0 1 6 6v24a6 6 0 0 1-6 6H68v20a6 6 0 0 1-6 6H38a6 6 0 0 1-6-6V68H12a6 6 0 0 1-6-6V38a6 6 0 0 1 6-6h20V12a6 6 0 0 1 6-6z'

export function CruzPlana({ className = '', relieve = true, id = 'c' }) {
  return (
    <svg viewBox="0 0 110 110" className={className} aria-hidden="true">
      <defs>
        <pattern id={`r-${id}`} width="10" height="9" patternUnits="userSpaceOnUse">
          <rect width="10" height="9" fill="#84b448" />
          <rect width="10" height="3" fill="#ffffff" fillOpacity=".26" />
        </pattern>
      </defs>
      {relieve && <path d={P} transform="translate(9 9)" fill="#4d7527" />}
      {relieve && <path d={P} transform="translate(5 5)" fill="#5d8a2f" />}
      <path d={P} fill={`url(#r-${id})`} />
      <path d={P} fill="none" stroke="#1f3a2e" strokeOpacity=".18" strokeWidth="1.2" />
    </svg>
  )
}

export function Logo({ claro = false }) {
  return (
    <span className="flex items-center gap-2.5">
      <CruzPlana className="size-9 shrink-0" id={claro ? 'l2' : 'l1'} />
      <span className="leading-none">
        <span className={`block font-display text-[1.02rem] font-bold tracking-tight ${claro ? 'text-crema' : 'text-botella'}`}>Centre Veterinari de Cornellà</span>
        <span className={`block text-[0.72rem] ${claro ? 'text-lima' : 'text-gris'}`}>Medicina y cirugía para tu mascota</span>
      </span>
    </span>
  )
}
