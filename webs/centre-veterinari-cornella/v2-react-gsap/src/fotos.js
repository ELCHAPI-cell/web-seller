// Fotos reales de la clínica (veterinario.es/wp-content/uploads), convertidas a WebP en 640 y 1280 px.
const urls = import.meta.glob('./assets/fotos/*.webp', { eager: true, query: '?url', import: 'default' })

export function foto(nombre) {
  const s = urls[`./assets/fotos/${nombre}-640.webp`]
  const b = urls[`./assets/fotos/${nombre}-1280.webp`]
  return b ? { src: b, srcSet: `${s} 640w, ${b} 1280w` } : { src: s }
}
