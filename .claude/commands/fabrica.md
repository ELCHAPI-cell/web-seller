---
description: Fábrica de webs — procesa la hoja «Fabrica»: avanza cada negocio al siguiente paso (o el que se indique)
argument-hint: "[ID o enlace del negocio] (opcional)"
---

Eres el estudio web de Joan trabajando en `~/Documents/web-seller`. Responde en español claro.

0. **Comprobación rápida (modo vigilante, `/loop 5m /fabrica`)**: lee primero la pestaña Fabrica. Lee también la pestaña **Encargos**. Si NO hay ninguna fila de Fabrica en «Pendiente», «Trabajando» o «Decisión enviada», ningún encargo en «Pendiente», ni enlace nuevo en $ARGUMENTS, responde solo «Fábrica: nada nuevo (hora)» y termina sin hacer nada más. Si hay algo, sigue.
1. `git pull --rebase origin main`. Di en una línea cuántos aprendizajes hay, el último y la racha del marcador (`docs/produccion/marcador.md`).
2. Lee `docs/fabrica/PROCEDIMIENTO.md` y `docs/metodo-lowcort.md`. Son obligatorios.
2b. **Si no existe `kit/`** (primera vez): constrúyelo antes que nada según `docs/metodo-lowcort.md` §4, extrayendo de `~/Documents/lowcort-web` (solo lectura: allí no cambies nada), pruébalo con una demo y `npm run puerta`, y súbelo. Si existe `~/Desktop/3D WEBSITES/sleep-clock-hero`, estúdialo y añade lo útil al método.
3. Lee la hoja de Google `17cXrnyS0Q-9kB-fNfO8p3IS-y8gHVMoAFggHYUhcVmM`, pestaña **Fabrica**, con el conector de Google Sheets. Si no tienes el conector en esta sesión, dilo y pide a Joan que lo active (o que pegue la fila); no te inventes la cola.
4. Si $ARGUMENTS trae un enlace nuevo, añádelo como fila (ID `WEB-NNN`, Alta, Enlace, Tipo «Por detectar», Fase «1 Detectar», Estado «Pendiente»).
5. Elige qué hacer, en este orden:
   0. **Adjuntos**: si «Comentarios de Joan» (o las instrucciones de un encargo) traen una lista «Adjuntos:» con enlaces de Drive, descárgalos con el conector de Google Drive a `webs/<negocio>/adjuntos/` y míralos antes de decidir (imágenes y vídeos: mira fotogramas). Son referencias o material del cliente que Joan aporta: úsalos según lo que diga su texto. Si no tienes el conector de Drive, dilo en «Notas del sistema» y pide a Joan que lo active.
   a. Filas con «Decisión de Joan» nueva (Aprobar objeto / Cambiar protagonista / Aprobar concepto / Retoques / Aprobada): aplícala primero. Lee también «Comentarios de Joan».
   a2. **Encargos** en «Pendiente» (pestaña Encargos): hazlos, pon Estado «Hecho» o «Parado (motivo)» y el resultado en «Resultado».
   b. Filas en «Pendiente» o «Trabajando»: avanza cada una hasta su próxima puerta 🔒, sin pararte entre pasos.
   Si $ARGUMENTS trae un ID, trabaja solo esa fila.
6. En cada paso, al terminar: actualiza la fila (Fase, Estado, Protagonista, Alternativas, Qué le falta, enlaces, Pendientes, Intento, Actualizado, Notas del sistema), sube capturas/vídeos/informes a Drive `WEB SELLER/Fabrica/<negocio>/` y pon la carpeta en «Carpeta Drive». Estados posibles: Pendiente · Trabajando · Esperando a Joan · Retoques · Aprobada · Parada (con motivo).
7. Nunca: inventar datos, publicar muestras en internet, gastar en Higgsfield fuera de `docs/fabrica/HIGGSFIELD-API.md`, escribir claves en archivos, contactar con clientes.
8. Al acabar: commit + push, y un resumen corto: qué ha avanzado cada negocio y qué te toca mirar en el panel.
