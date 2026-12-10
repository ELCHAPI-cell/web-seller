# FÁBRICA DE WEBS — procedimiento fijo (Joan, 10/12/2026)

Siempre los mismos pasos, para cada empresa. Dos caminos según si tiene web o no. El 3D y las fases de construcción son las de `docs/metodo-lowcort.md`; este documento manda en **cómo se analiza** y **qué se entrega**.

```
Joan añade un negocio en el panel (Fábrica)  →  fila en la hoja «Fabrica»
            │
   /fabrica en Claude Code (Mac)
            │
   PASO 1  DETECTAR: ¿tiene web propia?
      ├── SÍ  → CAMINO A (con web): auditoría al 100 %
      └── NO  → CAMINO B (sin web): base a partir de lo que hay
            │
   PASO 2  DIAGNÓSTICO: qué le falta (A) / qué necesita (B)
   PASO 3  PROTAGONISTA 3D: ranking con pruebas + 2 alternativas
   PASO 4  🔒 LABORATORIO (Joan aprueba o cambia el protagonista desde el panel)
   PASO 5  CONCEPTO + ESCENAS → 🔒 (Joan aprueba)
   PASO 6  CONSTRUCCIÓN + RENDER + PUERTA DE CALIDAD (automático, sin parar)
   PASO 7  🔒 ENTREGA: Joan pule datos, tomas, escenas y transiciones
   PASO 8  APRENDER (marcador + aprendizajes)
```

Cada paso escribe su resultado en la fila de la hoja **Fabrica** (fase, estado, enlaces) y sus archivos en `webs/<negocio>/` (Mac + GitHub) y en Drive `WEB SELLER/Fabrica/<negocio>/` (capturas, vídeos, informes).

---

## PASO 1 — Detectar si tiene web

Por este orden, y apuntar la fuente de cada comprobación en `FICHA.md`:
1. Si Joan pegó una URL de web: comprobar que carga, que es **del negocio** (nombre, dirección o teléfono coinciden) y que no es una página de terceros.
2. Ficha de Google (Maps): campo «sitio web».
3. Búsqueda web `"<nombre>" <municipio>` y `site:` del dominio probable.
4. Instagram / Facebook / TikTok: enlace de la biografía.

| Resultado | Camino |
|---|---|
| Dominio propio que carga y es del negocio | **A — Con web** |
| Solo ficha de Google, redes, Booksy/Treatwell/Fresha, TheFork, Linktree, página de directorio, o dominio caído/aparcado | **B — Sin web** (se apunta lo que sí hay: suele dar mucho material) |
| Dos negocios posibles con el mismo nombre | Parar y preguntar a Joan una vez, con las opciones |

---

## CAMINO A — CON WEB: auditoría al 100 %, sin dejar nada

**Rastreo completo** (Playwright con Chrome real):
- Leer `sitemap.xml` y `robots.txt`; seguir **todos** los enlaces internos hasta no encontrar páginas nuevas (límite de seguridad: 300 páginas; si se llega, se dice). Incluir el menú, el pie, los PDF (cartas, tarifas) y las páginas de idioma.
- Por cada página: URL, título, texto completo, encabezados, imágenes (con tamaño y texto alternativo), vídeos, formularios, botones de acción, enlaces externos.
- Guardar todo en `webs/<negocio>/analisis/` (`paginas.json`, capturas de cada página a 375 y 1440, y las imágenes del cliente en su tamaño original).

**Ficha del negocio** (`FICHA.md`, cada dato con URL y estado VERIFICADO / POR VERIFICAR / DESCONOCIDO):
nombre exacto · actividad · **todos los productos y servicios** (con precios si están publicados) · horario · dirección · teléfono · email · WhatsApp · sistema de reservas · idiomas · años de actividad (solo si están publicados) · equipo (solo si se nombra) · logo y colores · tipografías · tono de los textos · nota y número de reseñas de Google (con fecha) · redes y su actividad · textos legales.

**Diagnóstico «qué le falta»** (`DIAGNOSTICO.md`), en cuatro bloques, cada punto con su prueba:
1. **Lo que hace que no venda**: acción principal escondida o inexistente, sin teléfono a un toque, sin reservas, precios ocultos, horario desactualizado, sin mapa.
2. **Imagen**: aspecto anticuado, fotos de baja calidad o de stock, sin jerarquía, sin movimiento, nada que la distinga de la competencia.
3. **Técnico** (medido): Lighthouse móvil (rendimiento, accesibilidad, SEO), LCP, ¿se ve bien a 375 px?, errores de consola, HTTPS, enlaces rotos, peso de imágenes.
4. **Google y SEO local**: título y descripción con municipio, datos estructurados, coherencia web ↔ ficha de Google (horario, teléfono, dirección).
5. **Comparación con 3 competidores locales** (de Maps): qué tienen ellos que este no tiene, y viceversa.

Resumen en 3 frases para vender (va también a la hoja, columna «Qué le falta»).

---

## CAMINO B — SIN WEB: base a partir de lo que existe

Fuentes: ficha de Google (todas las pestañas: información, fotos, reseñas, «desde la empresa», productos/servicios), redes públicas (biografía, últimas 30 publicaciones, destacados), plataformas de reservas (carta de servicios y precios), directorios (Páginas Amarillas, Cámara de Comercio…), prensa local.

- `FICHA.md` igual que en A, con lo que se pueda confirmar. **Nada inventado**: lo que no esté se deja como hueco marcado (`[PENDIENTE CLIENTE: …]`).
- **Base del contenido** (`CONTENIDO.md`): a partir de la actividad y de lo que vende, la estructura típica de su sector (qué secciones necesita un negocio así para vender) **rellenada solo con datos reales**; los textos de apoyo describen el servicio en general, sin afirmar cosas concretas del negocio que no consten (ni años, ni premios, ni cifras).
- Fotos: las de Google y redes solo para la muestra privada, con nota de origen; si no hay, el protagonista 3D y los fondos de Blender cargan con lo visual.
- Diagnóstico corto: «sin web propia: quien os busca solo ve…» + qué pierde (reservas, llamadas, Google) + comparación con 3 competidores.

---

## PASO 3 — Protagonista 3D: elegido con pruebas, cambiable

No se elige «lo que queda bonito»: se elige **lo que más vende el negocio**, con evidencia. Tabla en `PROTAGONISTA.md`:

| Candidato | Pruebas (con fuente) | Puntos |
|---|---|---|
| p. ej. tarta de queso | aparece en 14 reseñas · 1.ª foto de Google · destacada en la carta · 6 publicaciones de Instagram | … |

Puntúa: menciones en reseñas · lugar en la web/carta · fotos propias · publicaciones en redes · precio o margen visible · lo que el negocio dice que es su especialidad. Gana el que más pruebas tiene; se proponen **2 alternativas** (otro producto, el objeto del oficio o el logo extruido).

En la hoja: «Protagonista 3D propuesto» + «Alternativas». **Si Joan ve que vende más otra cosa, lo escribe en «Comentarios de Joan» y elige otra alternativa en el panel**; en la siguiente ejecución se rehace solo el laboratorio y lo que depende de él.

---

## Qué se entrega: «la base y algo más»

La web llega a Joan **casi terminada** (puerta de calidad en verde) y además preparada para que ella la pula sin programar:

1. **`escenas.json`** — un archivo con cada escena: sección, texto, pose del protagonista (posición, tamaño, giro, cámara), progreso de la luz, transición de entrada y su duración. Cambiar una toma = cambiar un número.
2. **Modo editor** (`?editor=1` en la web): un panel lateral con deslizadores para mover el protagonista y la cámara en cada escena, probar curvas y tiempos de transición y **copiar el resultado** a `escenas.json`. También se le puede dictar el cambio a Claude Code en palabras («en la escena 3, el objeto más grande y a la izquierda»).
3. **`protagonista-config.js`** — medidas, colores y materiales del objeto; cambiar de producto = cambiar este archivo y volver a renderizar.
4. **Lista de pendientes** en amarillo dentro de la web y en el informe, con dónde va cada dato.
5. **Informe de venta** (`VENTA.md`): el «antes» (capturas de su web actual o de su ficha) frente al «después», el diagnóstico en 3 frases y el guion para presentarla al cliente.

---

## Reglas de la fábrica
- Una web a la vez por fase pesada (render, Lighthouse); el análisis de la siguiente puede ir en paralelo.
- Nunca se publica una muestra con la marca de un negocio que no es cliente (las webs se ven en el Mac o el iPhone; ver CLAUDE.md).
- Gasto de IA (Higgsfield): solo con el control de `docs/fabrica/HIGGSFIELD-API.md` y su tope por web.
- Si un paso falla 2 veces seguidas, se para esa web, se escribe el motivo en «Notas del sistema» y se pasa a la siguiente.
