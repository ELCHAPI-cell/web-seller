# COMPARACIÓN — v1 (HTML propio) frente a v2 (React + GSAP + Lenis + 3D)

Fecha: 24-11-2026. Las mediciones de las dos versiones se hicieron igual, el mismo día y en el mismo Mac, con servidor local.

Portadas lado a lado (izquierda v1, derecha v2): `comparacion-portada-375.webp` · `comparacion-portada-1440.webp`

## Resumen en una frase
v2 se parece a **su** clínica (sus verdes, su equipo, sus 8 estancias reales y su cruz) y tiene casi todos los datos completos. v1 era una ilustración amable pero genérica, con 17 pendientes. A cambio, v2 pesa más del doble y en móvil tarda en torno a 1 s más en mostrar la foto principal.

## 1. Diseño
| | v1 | v2 |
|---|---|---|
| Identidad | Paleta inventada (terracota, mostaza, verde bosque), porque no se veía su logo | **Sus colores**: verde del logo, verde botella del mostrador y lima de los uniformes |
| Protagonista | Ilustración SVG de perro y gato en un arco | **Foto real del equipo** + **la cruz de su logo** en 3D |
| Imágenes | Ninguna foto (no había acceso) | 14 fotos reales suyas: equipo, 3 veterinarios, 8 estancias y peluquería |
| Idea que ordena la web | «Como en casa» (metáfora del arco) | «La cruz verde»: sus 4 brazos son las 4 áreas, cada una con su responsable |
| Tipografía | Fraunces + Figtree | Bricolage Grotesque + Figtree (más contundente y moderna) |
| Contenido nuevo en v2 | — | Áreas con responsable, Cat Friendly Clinic, exóticos desde 2007, cirugía con garantías, financiación, planes Club Salud detallados, peluquería, VIP Virtual, sala de espera para gatos |
| Lo que v1 tenía y v2 no | Etapas de vida (cachorro/adulto/senior) y sección Consejos del blog | No se incluyeron: la web real no las organiza así. Se pueden recuperar si Joan quiere |

## 2. Movimiento
| | v1 | v2 |
|---|---|---|
| Motor | CSS + 7 KB de JS propio | GSAP 3.15 + ScrollTrigger + Lenis 1.3 |
| Portada | Titular línea a línea y animales que parpadean | SplitText (React Bits) por palabras con máscara; foto con parallax; cruz 3D que sigue al ratón |
| Scroll | Apariciones al entrar en pantalla | Cruz fija que gira hacia cada área; galería horizontal fijada; cinta que reacciona a la velocidad; lista de cirugía que se marca; tarjetas que se apilan |
| Scroll suave | No | Lenis en escritorio. En móvil, el dedo mueve la página de forma nativa |
| 3D | No | Sí, solo en escritorio y cargado aparte |
| Versión ligera | Sí (movimiento reducido, saveData y 2G) | Sí (los mismos casos + `?ligera`): sin 3D, sin secciones fijas, sin Lenis |

## 3. Peso
| | v1 | v2 (`dist/`) |
|---|---|---|
| Transferido en móvil (375 px, primera visita) | 194 KB (Lighthouse) | **459 KB** (revisión de Playwright; Lighthouse: 456 KB) |
| Transferido en escritorio (1440 px) | — | 750 KB con el 3D (494 KB en versión ligera) |
| JS | 3 KB comprimido | 137 KB comprimido (+241 KB del 3D, solo en escritorio) |
| Archivo para abrir con doble clic | La propia carpeta (404 KB) | `dist-un-archivo/index.html`, 2,4 MB |

## 4. Rendimiento en móvil (Lighthouse 12, modo móvil, mediana de 3 pasadas)
| | v1 | v2 |
|---|---|---|
| Rendimiento | **98** | 92 |
| LCP (lo principal visible) | 2,10 s | 3,15 s (la foto del equipo espera a que React pinte) |
| FCP (primer contenido) | 1,8 s | 2,1 s |
| TBT (bloqueo) | 0 ms | 6 ms |
| CLS (saltos de diseño) | 0,043 | **0,002** |
| Accesibilidad | 100 | 100 (axe-core: 0 fallos) |
| Buenas prácticas | 100 | 100 |
| SEO | 63 | 58 |

El SEO bajo de las dos versiones es intencionado: son muestras privadas con `noindex`. Publicadas, ese punto desaparece.
**Conclusión**: v2 sigue en verde (90 o más) en un móvil simulado de gama media. Lo que más se podría mejorar es el LCP, por ejemplo precargando la foto de la portada o generando el HTML de la portada de antemano (prerender). No lo he hecho sin preguntar, porque cambia la forma de construir.

## 5. Datos completados en v2 (antes pendientes en v1)
| Dato | v1 | v2 (fuente en `v2-react-gsap/INFORME.md` §2) |
|---|---|---|
| Número de WhatsApp | POR VERIFICAR | **625 140 582** |
| Horario por días | POR VERIFICAR | **L-V 9–14 y 17–21 · Sáb 10–14** (+ agosto) |
| Código postal | POR VERIFICAR | **08940** |
| Email | PENDIENTE CLIENTE | **veterinari.cornella@gmail.com** |
| Logo | Provisional (casa con huella) | Su cruz verde, interpretada (sigue pendiente el vector) |
| Colores | Inventados | **Los suyos** |
| Fotos reales | PENDIENTE CLIENTE | **14 fotos suyas** (las de las estancias son de 2015) |
| Contenido del Club Salud | PENDIENTE CLIENTE | **Lo que incluye cada plan** (precio: sigue pendiente) |
| Pack Cachorro | PENDIENTE CLIENTE | **Incluido**: «salud y prevención hasta los 7 meses» (veterinario.es/la-llegada-de-un-nuevo-cachorro-de-perro-a-casa/). Contenido y precio: siguen sin publicarse |
| Tipos de cirugía | PENDIENTE CLIENTE | Cirugía del paladar y de la estenosis nasal (braquicéfalos) + protocolo de garantías |
| Peluquería y tienda | PENDIENTE CLIENTE | **Completo** (servicios, tienda online y VIP Virtual) |
| Urgencias 24 h | PENDIENTE CLIENTE | **No ofrecen**: su propia web dice que, con la clínica cerrada, hay que ir a un hospital de urgencias (/video-consulta-con-tu-veterinario/). No se menciona |
| Nombres del equipo | No se usaban | Enric Ferrer, Manel Risco y Raquel Pérez, con su área |
| Dominio principal | POR VERIFICAR | veterinario.es (veterinariocornella.com es la web antigua con el blog) |
| Nota de Google | 4,5 · 420 (23-11) | 4,5 · 420 (comprobado de nuevo el 24-11) |
| Reseñas literales | PENDIENTE | Siguen sin poder citarse (Google solo muestra una vista limitada) |

**Pendientes: de 17 en v1 a 5 en v2**: cuotas del Club Salud, sábados de agosto, logo en vector, textos legales y confirmar que el local sigue como en las fotos de 2015.

## 6. Qué mejora y qué empeora
**Mejora:** parece la clínica de verdad; datos completos y con fuente; acción principal real (su WhatsApp); 3D con sentido (su cruz y sus 4 áreas), sin ser decoración; móvil igual de cuidado y sin 3D; accesibilidad sin fallos.
**Empeora:** el peso (más del doble en móvil); el LCP (+1 s); depende de compilar (`npm run build:all`) en vez de editar un HTML; las fotos de las estancias tienen 11 años.
