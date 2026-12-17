# Índice de aprendizajes

Léelo antes de diseñar cualquier web. Una línea por aprendizaje.

| ID | Problema concreto | Decisión | Estado |
|---|---|---|---|
| 001 | Sin fotos del cliente accesibles | Ilustración SVG propia, nunca fotos genéricas que parezcan el local (si hay fotos reales, ver 008) | Propuesto |
| 002 | Muestra abierta con doble clic: fuentes bloqueadas en file:// y mapa pesado | Fuentes incrustadas no bloqueantes + mapa que carga al pulsar | Propuesto |
| 003 | Encargo pide aggregateRating en Schema | No se pone; nota visible con fecha (regla 3) | Propuesto |
| 004 | Web React que hay que abrir con doble clic y que tiene 3D pesado | Dos salidas: dist/ (3D aparte, el móvil no lo baja) + un solo HTML para doble clic | Validado |
| 005 | Negocio de servicios sin objeto protagonista para 3D | El logo extruido en 3D, que además ordena las áreas (gira con el scroll); SVG en móvil | Propuesto |
| 006 | Efecto de React Bits que trae otra librería o su propio scroll | Reescribir con GSAP; desactivar su scroll suave (lo hace Lenis); licencia MIT + Commons Clause | Propuesto |
| 007 | Titular partido con SplitText leído a trozos | Texto completo solo para lector + piezas con aria-hidden (aria: 'none') | Validado |
| 008 | Fotos reales del local pero antiguas | Usarlas como reales con UNA nota al pie de la galería | Validado |
| 009 | Horario o cifras distintas según la fuente | Web oficial + comprobar en Google ese día; lo demás, POR VERIFICAR | Propuesto |
| 010 | Verde de marca claro ilegible / listas animadas con opacidad | Tono oscuro derivado para texto; animar posición, no opacidad; carruseles con foco | Propuesto |
| 011 | Pendiente marcado sin buscar bien | grep en el texto de todas las páginas antes de decir "no aparece" | Validado |
| 012 | Informe sin URL por dato | Tabla dato → URL exacta; deducciones propias marcadas | Validado |
| 013 | 3D protagonista con aspecto de juguete (bloques, rayas) | Volumen único con bordes suaves, material mate/satinado, luz suave y tono neutro; 2 propuestas en captura | Validado |
| 014 | Web React lenta en móvil (LCP > 2,5 s) | Portada prerender en el build; 3D después; medir con Lighthouse móvil (3,15 → 2,18 s) | Validado |
| 015 | Con prerender, el LCP casi no baja | Cargar React cuando el navegador confirma que ha pintado la foto principal (aviso LCP; si no, `load`) | Propuesto |
| 016 | Joan quiere ver la muestra en el móvil como artefacto | Las muestras con marca real no se publican como artefacto: capturas y vídeos a 375 px | Propuesto |
| 017 | Sin transiciones 3D entre secciones | El panel del objeto 3D crece hasta la sección siguiente mientras la cámara se acerca; «pasillo» en perspectiva en galerías | Propuesto |
| 018 | 3D solo decorativo, sin nada que elegir | «Elige un área»: botones accesibles + clic y arrastre en el 3D; en móvil, botones táctiles y carrusel | Propuesto |
| 019 | Pantalla casi vacía que la revisión no detecta | Medir el % con contenido de cada pantalla en la revisión automática | Propuesto |
| 020 | Transiciones e interactividad añadidas al final | Diseñarlas en el concepto, sección a sección | Propuesto |
| 021 | Solo probado con móvil emulado | Probar en un móvil físico antes de entregar | Propuesto |
| 022 | Auditoría de la web actual a mano y rastreo colgado en Wix | `scripts/rastreo.py`: todas las páginas, imágenes originales, acciones y conteo de menciones como prueba | Propuesto |
| 023 | Alternativas de protagonista solo descritas con palabras | `src/alternativa-<nombre>.js` + `npm run laboratorio -- <nombre>`, misma luz y cámara | Propuesto |
| 024 | Protagonista = un procedimiento (implante) que no da sentido a toda la web | Protagonista = el resultado que desea el cliente final; los procedimientos, en su sección | Validado |
| 015J | Web hecha solo con código y fotos viejas: genérica, sin 3D en móvil | Recursos primero: portada generada + 3D en imagen y vídeo + scroll de referencia grabado + DESIGN.md; móvil con vídeo | Validado |
| 016J | Créditos de IA que se gastan sin control | Presupuesto mes/semana/web, aviso con coste y saldo antes de cada generación, registro real (docs/creditos/) | Validado |
| 017J | Webs planas sin recurso visual y dependientes de créditos de IA | Método LowCort: protagonista 3D en código aprobado en laboratorio + una escena que da 3D, móvil, fotogramas y fijas + Blender para ambiente + director de poses (`docs/metodo-lowcort.md`) | Validado |
