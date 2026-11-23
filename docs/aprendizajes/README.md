# Aprendizajes — cómo mejora el sistema con cada web

No hay plantillas ni estilos predefinidos. Cada web se diseña desde cero según el negocio, su web actual (o su ausencia) y lo que necesita. Lo que se reutiliza no son diseños: son **decisiones probadas**, cada una ligada al problema concreto que resolvió.

## Qué es un aprendizaje
Un aprendizaje responde a: *"Cuando una empresa tiene ESTE problema concreto, hacer ESTO funcionó (o falló) por ESTE motivo."*

Ejemplos de "problema concreto" (pequeños y reconocibles):
- La web actual no tiene precios y el negocio vive de reservas en Booksy.
- El negocio no tiene ni una foto propia de calidad.
- El horario de Google y el de la web no coinciden.
- El hero en móvil tapaba el botón de llamar.
- Una animación ligada al scroll iba a tirones en un móvil de gama baja.

## Cuándo se escribe
- **Durante cada web**: cada decisión de diseño, contenido, movimiento o técnica que no sea obvia.
- **Al recibir correcciones de Joan**: toda corrección es un aprendizaje (qué estaba mal, por qué, cómo evitarlo).
- **Al terminar cada web**: repaso final de lo que salió bien y lo que no.

## Cómo se usa
Antes de diseñar una web nueva: lee `indice.md`, identifica qué problemas de la lista tiene este negocio y aplica sus aprendizajes **validados**. Lo que sea nuevo se decide desde cero y se registra.

## Archivos
- `indice.md` — una línea por aprendizaje: ID · problema · decisión · estado. Es lo que se lee primero.
- `NNN-nombre-corto.md` — la ficha completa (plantilla abajo).

## Estados
- **Propuesto** — se aplicó una vez; aún no sabemos si funciona siempre.
- **Validado** — Joan lo aprobó o funcionó en 2+ webs. Se aplica por defecto cuando aparece el problema.
- **Descartado** — falló o Joan lo rechazó. Se guarda para no repetir el error.
- **Mejorado por NNN** — sustituido por otro aprendizaje mejor.

## Plantilla de ficha
```
# NNN · Nombre corto
Estado: Propuesto | Validado | Descartado | Mejorado por NNN
Categoría: contenido | estructura | diseño visual | movimiento | 3D/medios | móvil | rendimiento | SEO local | conversión | proceso
Webs donde se aplicó: <negocio> (fecha)

## Problema concreto
Qué le pasaba a la empresa o a su web, en una o dos frases. Cómo reconocerlo en otra empresa (señales).

## Qué se hizo
La decisión exacta (con valores concretos si los hay: duración, curva, tamaños, orden de secciones…).

## Por qué
El razonamiento y la evidencia (dato del negocio, medición, captura, comentario de Joan).

## Cuándo repetirlo
Condiciones en que aplica. Y cuándo NO aplica.

## Resultado
Cómo quedó (capturas en qa/ o enlace) y qué dijo Joan.

## Cómo hacerlo (técnico)
Pasos o fragmento de código propio necesarios para repetirlo.
```
