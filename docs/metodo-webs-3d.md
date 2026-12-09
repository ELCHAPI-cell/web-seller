# Método para webs 3D de nivel alto (vídeo de 11 min que envió Joan, 29/11/2026)

> **Actualizado 09/12/2026:** el algoritmo vigente es `docs/metodo-lowcort.md`. De este vídeo se mantiene: recursos antes que código, referencias grabadas en vídeo y `DESIGN.md`. Lo que cambia: el objeto 3D ya no se genera con Higgsfield como imagen + vídeo, sino que se construye en código (three.js) y una sola escena produce también la versión móvil. Higgsfield queda como último recurso.

Fuente: vídeo de un creador que dice haber hecho ~100 webs con IA. Transcrito completo. Resumen fiel + cómo lo aplicamos.

## La idea central
Una web "espectacular" no sale de pedirle a Claude "hazme una web": sale de **tres ingredientes que se preparan ANTES de programar**:
1. **Imagen de portada (hero)** generada con un modelo de imagen, con el estilo final ya decidido (no la improvisa el código).
2. **Objeto 3D protagonista** (en el vídeo: una abeja, una pila de discos azules, un cristal…), normalmente **renderizado como imagen y como vídeo** que se mueve con el scroll.
3. **Un prompt-especificación muy detallado** de la página (los de motionsites.ai: posiciones, tipografía, animaciones, tiempos).

## Los pasos que enseña
1. Pedir a Claude solo la portada con el texto real → sale "genérica".
2. Hacer captura de una web de referencia que guste.
3. Con un modelo de imagen (GPT Image, Nano Banana…): "crea una imagen como la referencia, pero con nuestro objeto/estilo" → nueva imagen de portada.
4. Dársela a Claude: "que la tipografía y la posición de todos los elementos coincidan con esta imagen".
5. **Grabar en vídeo el scroll de la web de referencia** y dárselo a Claude: "construye el resto de la página con el mismo ritmo y posiciones, con nuestro texto, sin añadir recursos nuevos, y que el objeto 3D se mueva como en el vídeo al hacer scroll".
6. Segunda vía: partir de un recurso visual (imagen) + una plantilla de motionsites y **generar el vídeo de portada con un modelo de vídeo (Seedance 2.5, vía Higgsfield u otro)** a partir de esa imagen.
7. Publicar en Vercel.

Fuentes de referencias que cita: motionsites.ai (prompts, algunos gratis), getdesign.md (archivos DESIGN.md con el sistema visual de una web: colores, tipos, espaciado, movimiento), land-book (galería de webs).

## Lo que cambia en nuestro sistema
- **Recursos primero.** Antes de programar, cada web tiene: portada (imagen) + objeto o escena 3D (imagen + vídeo corto en bucle o ligado al scroll) + `DESIGN.md` propio de la web + especificación detallada.
- **El "3D" de estas webs suele ser vídeo o secuencia de imágenes**, no solo WebGL. Eso permite que **el móvil también tenga el efecto 3D** (vídeo ligero), en vez de quitarlo.
- **Referencia en movimiento.** Joan aporta webs o vídeos de referencia; Claude Code graba el scroll (Playwright) y lo usa como guía de ritmo, posiciones y movimiento. Se copia el patrón, nunca textos, imágenes, logos ni código de la referencia (regla 2).
- **Generación de recursos** con Higgsfield (imagen: GPT Image / Nano Banana; vídeo: Seedance 2.5, Kling, Veo). Requiere créditos: preguntar a Joan antes. Alternativa gratis: render del objeto 3D con Blender en el Mac.

## Lo que NO adoptamos del vídeo
- "Copiar el texto de otra web": usamos solo el texto real del cliente.
- "Coger imágenes de Pinterest porque lo hecho con IA no tiene copyright": no se puede saber con certeza qué es IA ni quién tiene derechos, y la ley no es igual en todos los países. Generamos nuestros propios recursos.
- "No hace falta revisar el móvil": seguimos revisando 375 px siempre.
- Lo generado con IA nunca se presenta como el local, el equipo o los trabajos reales del cliente.
