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

// Cruz suave (SVG): la misma silueta de un solo volumen y los mismos verdes satinados que la cruz 3D (aprendizaje 013), sin rayas.
// Se ve en móvil, en la versión ligera y mientras llega el 3D en escritorio, para que el cambio no salte.
function contorno(w = 0.5, L = 1.5, rO = 0.24, rI = 0.2) {
  const V = [[w, -L, rO], [w, -w, rI], [L, -w, rO], [L, w, rO], [w, w, rI], [w, L, rO], [-w, L, rO], [-w, w, rI], [-L, w, rO], [-L, -w, rO], [-w, -w, rI], [-w, -L, rO]]
  const n = V.length, f = (v) => +v.toFixed(3)
  const pt = (i, j, r) => { const [x, y] = V[i], [a, b] = V[j], d = Math.hypot(a - x, b - y); return [x + ((a - x) / d) * r, y + ((b - y) / d) * r] }
  let d = ''
  for (let i = 0; i < n; i++) {
    const a = pt(i, (i - 1 + n) % n, V[i][2]), b = pt(i, (i + 1) % n, V[i][2])
    d += `${i ? 'L' : 'M'}${f(a[0])} ${f(-a[1])}Q${f(V[i][0])} ${f(-V[i][1])} ${f(b[0])} ${f(-b[1])}`
  }
  return d + 'Z'
}
const SUAVE = contorno()

export function CruzSuave({ className = '', id = 's', style }) {
  return (
    <svg viewBox="-1.9 -1.9 3.8 3.8" className={className} style={style} aria-hidden="true">
      <defs>
        <radialGradient id={`g-${id}`} cx="35%" cy="28%" r="85%">
          <stop offset="0" stopColor="#9fd05e" />
          <stop offset=".5" stopColor="#6f9e3a" />
          <stop offset="1" stopColor="#4d7527" />
        </radialGradient>
        <filter id={`b-${id}`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation=".09" /></filter>
      </defs>
      <path d={SUAVE} transform="translate(.07 .13)" fill="#0f2219" opacity=".35" filter={`url(#b-${id})`} />
      <path d={SUAVE} fill={`url(#g-${id})`} />
      <path d={SUAVE} fill="none" stroke="#ffffff" strokeOpacity=".22" strokeWidth=".03" transform="translate(-.012 -.018)" />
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
