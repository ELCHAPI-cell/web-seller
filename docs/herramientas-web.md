# Herramientas de construcción de webs (vídeo de Joan, 23/11/2026)

Fuente: vídeo de TikTok (41 s) que envió Joan. Tesis: "No dejes que Claude construya tu web sin estas tres herramientas; si no, la web parecerá genérica ('slop') y no gustará."

## Lo que dice el vídeo (transcripción completa, traducida)
1. **GSAP** — "herramienta de animación que usan los profesionales para que sus diseños se vean increíbles". Ejemplo en pantalla: `gsap.to(".card", { x: 560, rotation: 360, duration: 1.2, ease: "power4.out" })`.
2. **Lenis** — "da ese scroll suave y mantecoso que hace que todo se sienta caro".
3. **React Bits** — "una biblioteca de animaciones: copias y pegas textos en movimiento, fondos y botones".
4. Alternativa: **21st.dev** — "biblioteca viva de interfaces" (componentes React ya hechos).
5. Cómo: "pega los tres enlaces en Claude Code y él los añade". En pantalla Claude Code ejecuta `npm install gsap lenis`, crea `components/Silk.jsx` (un fondo animado de React Bits) y actualiza `app/page.jsx` (proyecto Next.js con React).

Enlaces que muestra:
- github.com/greensock/GSAP
- github.com/darkroomengineering/lenis
- github.com/DavidHDev/react-bits
- 21st.dev

Webs de ejemplo que aparecen (solo como inspiración visual, nunca para copiar): una web de auriculares con producto 3D que gira al bajar ("Sound Without Boundaries"), zentry.com (flor 3D de partículas con tipografía gigante), portfolios con textos glitch y fondos animados.

## Qué son de verdad (verificado)
No son "conexiones" de GitHub ni conectores de Claude: son **bibliotecas de código** (piezas que se instalan dentro de cada web). GitHub es solo donde se publica su código. No hay que conectar nada a la cuenta de GitHub de Joan.

| Herramienta | Qué hace | Licencia / coste | Se instala con |
|---|---|---|---|
| GSAP (+ ScrollTrigger, SplitText…) | Motor de animación y animaciones ligadas al scroll | Gratis, también comercial (licencia "No Charge" de Webflow). Solo pide licencia de pago si los usuarios finales pagan por usar el sitio, que no es nuestro caso | `npm install gsap` |
| Lenis | Scroll suave | Código abierto (MIT) | `npm install lenis` |
| React Bits (reactbits.dev) | 165+ componentes animados: textos, fondos, botones, efectos | **MIT + Commons Clause** (comprobado el 24-11-2026): uso libre en webs, también comerciales y de pago; prohibido revender o redistribuir los componentes en sí. Copiar la licencia junto al código. Ojo: algunos dependen de la librería `motion` (ver aprendizaje 006) | Copiar el componente o `npx shadcn add` |
| 21st.dev | Catálogo de componentes React de la comunidad (heroes, fondos, navegación…) | Componentes MIT. Cuenta gratis con instalaciones diarias limitadas; tiene un servidor MCP (conector para Claude Code) con clave API propia | `npx shadcn add "https://21st.dev/r/…"` o su MCP |

## Consecuencias para nuestro sistema
1. **Tecnología de las webs:** React Bits y 21st.dev son componentes de **React**. Las webs pasan de HTML suelto a un proyecto **React (Vite o Next.js) + Tailwind + GSAP + Lenis**, que se compila a archivos estáticos (se puede publicar como muestra privada y luego en Vercel).
2. **No es una plantilla:** los componentes son piezas sueltas (un fondo, un efecto de texto). Se combinan, se recolorean y se adaptan a cada empresa. Prohibido montar una web solo pegando componentes tal cual: eso es justo el aspecto "genérico" que critica el vídeo.
3. **Regla 2 (diseño propio) sigue igual:** usar bibliotecas con licencia abierta está permitido; copiar código, textos o imágenes de webs de referencia (zentry, la de auriculares…) sigue prohibido.
4. **Lo que el vídeo NO cubre:** objetos 3D de verdad (el auricular que gira, la flor de partículas). Eso necesita **Three.js / React Three Fiber** y un modelo 3D (del cliente, Blender o Higgsfield).
5. **GitHub:** el vídeo no habla de sincronización. Nuestra sincronización (hook + autosync + repositorio `ELCHAPI-cell/web-seller`) ya funciona y no cambia.

## Pendiente de decidir con Joan
- ~~Next.js o Vite~~ → **Vite + React** (usado en el veterinario v2, 24-11-2026), con dos salidas: `dist/` y un solo archivo (aprendizaje 004).
- Conectar el MCP de 21st.dev en Claude Code (requiere crear cuenta y clave en 21st.dev/mcp; la clave la pega Joan, nunca en el chat).
