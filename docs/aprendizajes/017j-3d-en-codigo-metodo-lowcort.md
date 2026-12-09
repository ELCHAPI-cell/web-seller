# 017J · 3D espectacular sin IA de pago: protagonista en código + una escena que lo genera todo (método LowCort)
Estado: Validado (Joan, 09/12/2026: "he conseguido crear una web sin necesidad de Higgsfield… con transiciones 3D, modelos 3D y todo")
Categoría: 3D/medios/proceso
Webs donde se aplicó: LOWCORT (tienda Shopify, 26/11–09/12/2026)

## Problema concreto
Las webs de WEB SELLER salían planas o "no entregables" (veterinario v2) porque faltaba el recurso visual principal, y el método del vídeo de 11 min dependía de generar imagen y vídeo con Higgsfield (créditos, 0 de saldo). Señales: "no veo ningún movimiento 3D", "esto no es entregable", saldo de créditos a cero.

## Qué se hizo (en LowCort)
- Protagonista 3D construido con three.js desde **un solo archivo de medidas y colores**, prototipado aparte ("laboratorio") y aprobado por Joan antes de la web.
- **Una escena** que produce el 3D en vivo, el póster, 24 fotogramas WebP, las imágenes fijas y la galería con un script.
- Ambiente con **Blender por script** (gratis), marcado provisional.
- **Director de poses**: un lienzo fijo para toda la página; cada sección declara la pose del objeto y GSAP *scrub* las enlaza (las transiciones 3D).
- Móvil con 3D al primer gesto, lento → fotogramas, reducido → fijas; calidad adaptable. Lighthouse móvil 99.

## Por qué
Gratis, sin depender de créditos, coherente (todo sale del mismo modelo) y rápido de repetir: si el objeto cambia, se vuelve a renderizar todo con un comando.

## Cuándo repetirlo
**En todas las webs, por defecto** (ver `docs/metodo-lowcort.md`). Para negocios sin producto, el protagonista es el objeto emblemático del oficio o el logo extruido (005). Higgsfield queda como último recurso para fotos de ambiente realistas, con control de créditos (016J).
