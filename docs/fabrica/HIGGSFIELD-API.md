# Higgsfield por API: pagar por web creada, con el gasto controlado

Estado: **preparado, no activado.** El sistema funciona sin Higgsfield (3D en código + Blender). Esto es opcional.

## Lo que se sabe (comprobado el 10/12/2026)
- La API de Higgsfield es un producto aparte de la web higgsfield.ai: saldo en dólares, pago por generación, sin suscripción. Recarga mínima: 5 $. Las imágenes se cobran por imagen y los vídeos por segundo.
- El plan de higgsfield.ai (y la prueba gratis de 3 días) **no** sirve para la API, y viceversa.
- Cuando el saldo llega a 0, se para solo: es el mejor freno.
- Precio exacto de cada modelo: en el catálogo de la consola (console.higgsfield.ai). **Por verificar** antes de fijar los topes.

## Cómo se conecta (lo hace Joan, una vez)
1. Crear la cuenta de API en console.higgsfield.ai y recargar **solo lo que se quiera gastar ese mes** (empezar con 5–10 $). Sin recarga automática.
2. Crear una clave de API.
3. Guardarla en el **Llavero del Mac** (nunca en un archivo ni en el chat):
   `security add-generic-password -a joan -s higgsfield-api -w` (pide la clave sin mostrarla).
4. Claude Code la lee al usarla con `security find-generic-password -s higgsfield-api -w`.

## Freno de gasto (lo aplica el script `kit/ia/higgsfield.mjs`)
- `docs/creditos/presupuesto.json`: tope **por web** (propuesta: 1,50 $), tope **por mes** (propuesta: 15 $) y modelos permitidos.
- Antes de cada generación: pide el precio al catálogo, comprueba los dos topes y lo apunta en la hoja «Fabrica» (columna «Coste IA») y en `docs/creditos/registro.md`. Si se pasa, **no genera** y lo escribe en «Notas del sistema».
- Solo para: una foto de ambiente realista que no exista y que Blender no resuelva. Nunca para el protagonista 3D (va en código).
- Una generación por llamada, imagen antes que vídeo, nunca repetir sin pedirlo.

## La prueba gratis de 3 días (web y conector, no API)
Sirve para probar generaciones desde el chat. Ojo: hay que poner tarjeta y, si no se cancela antes de los 3 días, se cobra automáticamente (79 € el primer mes y luego 129 €/mes). Se cancela diciendo «cancel auto-renewal» en el chat de Claude.
