// Ayudas sin three.js (para que el director no arrastre el 3D: three solo se descarga cuando hace falta).
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t) }
export const CLAVES = ['cx', 'cy', 'alto', 'yaw', 'elev', 'fy']
