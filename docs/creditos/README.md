# Control estricto de créditos de Higgsfield (regla de Joan, 29/11/2026)

Joan paga una mensualidad y **no quiere gastarla en una semana**. Objetivo: el menor número de créditos posible con el mayor efecto.

## 1. Presupuesto
- Al empezar cada sesión que pueda generar: consulta el saldo real (herramienta `balance` de Higgsfield) y apúntalo en `registro.md`.
- **Tope mensual** = créditos del plan. **Tope semanal** = 25 % del mensual. **Tope por web** = lo que Joan apruebe en el concepto (por defecto, máximo el 15 % del mensual).
- Reserva de seguridad: el último 15 % del mes no se toca sin permiso expreso.
- Nunca activar recarga automática ni comprar créditos.
- Ojo: según Higgsfield, lo "ilimitado" y las generaciones gratis de los planes solo funcionan en su web, no a través de Claude. Desde Claude todo gasta créditos.

## 2. Antes de CADA generación (sin excepción)
Calcula el coste con las herramientas de estimación (`estimate_image_cost`, `estimate_video_cost`) y enseña a Joan este bloque, y espera su "sí":

```
GENERACIÓN PROPUESTA
Qué: …                     Para qué sección: …
Modelo y ajustes: … (resolución, duración)
Coste estimado: X créditos
Saldo ahora: A · Saldo después: A − X
Gastado este mes: M (P % del plan) · Esta semana: S de T
Gastado en esta web: W de tope Z
Alternativa gratis: … (Blender / foto real / código) y por qué no basta
```
Sin "sí" de Joan, no se genera. Un "sí" vale para esa generación, no para las siguientes.

## 3. Cómo gastar menos y acertar más
1. **Gratis primero:** fotos reales del cliente, código (Three.js, SVG, GSAP), render con Blender. Solo se genera lo que no puede salir de ahí.
2. **Imagen antes que vídeo:** primero la imagen fija (barata); el vídeo solo cuando Joan aprueba esa imagen, y se hace **a partir de ella** (imagen a vídeo).
3. **Borrador barato, final bueno:** pruebas en resolución baja / modelo económico; la versión final, una sola vez.
4. **Una generación por llamada:** nada de lotes ni variaciones múltiples salvo que Joan lo pida.
5. **Vídeos cortos (≈5 s) en bucle** o ligados al scroll; nunca vídeos largos.
6. **Prompt preparado antes:** referencia, encuadre, colores y movimiento definidos por escrito y enseñados a Joan, para no repetir.
7. **Nunca repetir una generación** porque no guste sin preguntar: primero se explica qué cambiaría y cuánto cuesta.
8. **Reutilizar:** todo recurso generado se guarda en `webs/<negocio>/recursos/` con su prompt; no se vuelve a generar lo que ya existe.

## 4. Después de cada generación
- Consulta el saldo real otra vez (`balance`) y anota en `registro.md` el coste **real** (puede diferir del estimado).
- Si el coste real superó la estimación en más de un 20 %, avisa a Joan.

## 5. Paradas automáticas
- Si una web llega a su tope: para y pregunta.
- Si la semana llega a su tope: no se genera más esa semana sin permiso.
- Si queda menos del 15 % del mes: solo lo imprescindible y con permiso.
- Resumen al final de cada sesión: gastado hoy, saldo, % del mes, qué se consiguió con ello.
