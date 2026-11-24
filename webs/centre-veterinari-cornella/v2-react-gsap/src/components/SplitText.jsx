/*
 * Adaptado de React Bits — SplitText (https://github.com/DavidHDev/react-bits,
 * src/tailwind/TextAnimations/SplitText). Copyright (c) 2026 David Haz.
 * Licencia "MIT + Commons Clause": uso permitido dentro de una web; no se revende el componente.
 * Texto completo de la licencia: src/components/LICENSE-react-bits.md
 *
 * Cambios para el Centre Veterinari de Cornellà (ver INFORME §5):
 *  - Accesibilidad: el texto completo va en un <span> solo para lector de pantalla y las piezas animadas
 *    llevan aria-hidden, así el titular se lee entero y no letra a letra (GSAP SplitText con aria: 'none').
 *  - Se quitan los modos hover / click / loop (no aportan en una clínica) y el muelle del ratón.
 *  - Corte por palabras con máscara, entrada desde abajo más lenta (1,1 s, power4.out, 70 ms entre palabras).
 *  - Versión ligera: si `lite` (movimiento reducido, ahorro de datos, 2G), no se divide nada.
 */
import { useRef, useState, useEffect } from 'react'
import { gsap } from 'gsap'
import { SplitText as GSAPSplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(GSAPSplitText, useGSAP)

const fontsAreLoaded = () => typeof document !== 'undefined' && (!document.fonts || document.fonts.status === 'loaded')

export default function SplitText({
  text,
  as: Tag = 'span',
  className = '',
  delay = 70,
  duration = 1.1,
  ease = 'power4.out',
  splitType = 'words',
  lite = false,
  startDelay = 0.15,
}) {
  const ref = useRef(null)
  const [fontsLoaded, setFontsLoaded] = useState(fontsAreLoaded)
  const [ready, setReady] = useState(lite)

  useEffect(() => {
    if (fontsLoaded) return undefined
    let on = true
    document.fonts.ready.then(() => on && setFontsLoaded(true))
    return () => { on = false }
  }, [fontsLoaded])

  useGSAP(
    () => {
      const el = ref.current
      if (!el || lite || !fontsLoaded) return undefined
      const split = new GSAPSplitText(el, {
        type: splitType,
        mask: splitType.includes('chars') ? 'chars' : 'words',
        aria: 'none',
        smartWrap: true,
        wordsClass: 'split-word',
        charsClass: 'split-char',
      })
      const pieces = splitType.includes('chars') ? split.chars : split.words
      setReady(true)
      const tl = gsap.fromTo(
        pieces,
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration, ease, stagger: delay / 1000, delay: startDelay, clearProps: 'transform,opacity' },
      )
      return () => { tl.kill(); split.revert() }
    },
    { dependencies: [text, lite, fontsLoaded], scope: ref, revertOnUpdate: true },
  )

  return (
    <>
      <span className="sr-only-text">{text}</span>
      <Tag ref={ref} aria-hidden="true" className={className} style={{ visibility: ready ? undefined : 'hidden', display: 'block' }}>
        {text}
      </Tag>
    </>
  )
}
