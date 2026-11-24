# 005 · Horario verificado → indicador "Abierto ahora" y fila de hoy
Estado: Propuesto
Categoría: conversión
Webs donde se aplicó: Centre Veterinari de Cornellà (24-11-2026)

## Problema concreto
Negocio que trabaja siempre con cita previa por teléfono/WhatsApp: si llamas cerrado, no contestan.

## Qué se hizo
Un indicador bajo la foto del hero: "Abierto ahora · hasta las 21:00" o "Cerrado · abre mañana a las 9:00", calculado en hora de Madrid con el horario publicado (y su horario de agosto). En la tabla de horario, la fila de hoy se marca con "Hoy". Lo no publicado (sábados de agosto, festivos) no se afirma.

## Por qué
Responde a la pregunta del visitante justo antes de pulsar "Llamar". Solo usa datos verificados.

## Cuándo repetirlo
Cuando el horario esté verificado en la web del cliente o en Google. NO si el horario está sin confirmar.

## Cómo hacerlo (técnico)
Intl.DateTimeFormat con timeZone "Europe/Madrid" (formatToParts) → día, minutos y mes; tramos en minutos por día. Ver muestra-centre-veterinari-cornella/assets/js/main.js.
