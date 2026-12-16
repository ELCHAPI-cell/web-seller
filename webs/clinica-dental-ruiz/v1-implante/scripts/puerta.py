#!/usr/bin/env python3
"""npm run puerta — PUERTA DE CALIDAD (método LowCort, fase 7). No se enseña nada hasta que todo esté en verde.

Sobre dist/ (vista previa local):
  1. 375 / 390 / 1440 px, con y sin movimiento reducido: 0 errores de consola, 0 desbordes, captura completa,
     y % de cada pantalla con contenido (aprendizaje 019: ninguna pantalla casi vacía).
  2. Vídeo del scroll a 375 y 1440, con y sin movimiento reducido.
  3. Modo: en escritorio llega a 3D; ?fotogramas da fotogramas; movimiento reducido da «estatico».
  4. Accesibilidad: axe (WCAG 2.1 AA) sin fallos graves ni críticos, contraste incluido; teclado con foco visible.
  5. Lighthouse móvil, 3 pasadas, el PEOR resultado: rendimiento ≥ 85 y LCP < 2,5 s.
  6. Reglas: noindex, Schema sin aggregateRating.
Salida: qa/puerta.json, qa/PUERTA.md, capturas y vídeos en qa/. Código de salida 1 si algo falla.
Opciones: --sin-lighthouse (solo para pruebas rápidas: la puerta NO cuenta como pasada)."""
import asyncio, json, pathlib, shutil, subprocess, sys, io
from PIL import Image, ImageStat
from playwright.async_api import async_playwright
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from _chrome import ruta_chrome  # noqa: E402
from servidor import servidor, ROOT  # noqa: E402

QA = ROOT / "qa"; QA.mkdir(exist_ok=True)
AXE = (ROOT / "node_modules/axe-core/axe.min.js").read_text()
SIN_LH = "--sin-lighthouse" in sys.argv
RES = {"casos": [], "fallos": [], "avisos": []}
IGNORAR = ("favicon", "net::ERR_ABORTED")


def falla(t): RES["fallos"].append(t); print("  ✗", t)
def aviso(t): RES["avisos"].append(t); print("  !", t)


JS_TEXTOS = """() => [...document.querySelectorAll('h1,h2,h3,p,li,a,button,span,small,strong')].filter(e => {
  const r = e.getBoundingClientRect(); if (r.width < 8 || r.height < 8 || r.bottom < 0 || r.top > innerHeight) return false;
  if ([...e.childNodes].every(n => n.nodeType !== 3 || !n.textContent.trim())) return false;
  const s = getComputedStyle(e); return s.visibility !== 'hidden' && +s.opacity > 0.5 && !e.closest('aside[aria-label="Editor de escenas"]');
}).slice(0, 40).map(e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e);
  const cv = document.createElement('canvas'); cv.width = cv.height = 1; const g = cv.getContext('2d'); g.fillStyle = s.color; g.fillRect(0, 0, 1, 1);
  const c = [...g.getImageData(0, 0, 1, 1).data].slice(0, 3);   // oklch/lab de Tailwind 4 → RGB
  return { t: e.textContent.trim().slice(0, 30), x: r.left, y: r.top, w: r.width, h: r.height, c, grande: parseFloat(s.fontSize) >= 24 || (parseFloat(s.fontSize) >= 18.6 && +s.fontWeight >= 700) } })"""


def _lum(rgb):
    def ch(v):
        v /= 255
        return v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4
    return 0.2126 * ch(rgb[0]) + 0.7152 * ch(rgb[1]) + 0.0722 * ch(rgb[2])


def contraste_sobre_fondo(png, textos, dpr):
    """Contraste del texto contra lo que hay DETRÁS en la captura real (3D, fotos, degradados): axe no puede medirlo.
    Fondo estimado = mediana de la caja del texto (el texto ocupa menos de la mitad de sus píxeles)."""
    im = Image.open(io.BytesIO(png)).convert("RGB"); malos = []
    for t in textos:
        col = tuple(t["c"])
        caja = im.crop((int(t["x"] * dpr), int(t["y"] * dpr), int((t["x"] + t["w"]) * dpr), int((t["y"] + t["h"]) * dpr)))
        if caja.width < 2 or caja.height < 2: continue
        caja = caja.resize((min(caja.width, 160), min(caja.height, 40)))
        px = list(caja.getdata())
        resto = [q for q in px if sum(abs(q[i] - col[i]) for i in range(3)) > 90]   # fuera los píxeles del propio texto
        if len(resto) < len(px) * 0.2: resto = px
        resto.sort(key=lambda q: _lum(q)); fondo = resto[len(resto) // 2]
        a, b = _lum(col), _lum(fondo); r = (max(a, b) + 0.05) / (min(a, b) + 0.05)
        if r < (3 if t["grande"] else 4.5): malos.append(f"«{t['t']}» {r:.1f}:1")
    return malos


def huecos(png):
    """% de casillas (de 12×20) con detalle visible. Una pantalla con < 6 % se considera casi vacía."""
    im = Image.open(io.BytesIO(png)).convert("L").resize((120, 200))
    con = 0
    for y in range(0, 200, 10):
        for x in range(0, 120, 10):
            if ImageStat.Stat(im.crop((x, y, x + 10, y + 10))).stddev[0] > 9:
                con += 1
    return round(100 * con / 240)


async def recorre(b, url, w, h, movil, red, video=False, sufijo=""):
    nombre = f"{w}-{'reducido' if red else 'movimiento'}{sufijo}"
    kw = dict(viewport={"width": w, "height": h}, is_mobile=movil, has_touch=movil, reduced_motion="reduce" if red else "no-preference",
              device_scale_factor=2 if movil else 1)
    if video:
        kw.update(record_video_dir=str(QA / "_v"), record_video_size={"width": w, "height": h})
    ctx = await b.new_context(**kw)
    pg = await ctx.new_page()
    errs = []
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("response", lambda r: errs.append(f"{r.status} {r.url}") if r.status >= 400 else None)
    await pg.goto(url, wait_until="load"); await pg.wait_for_timeout(1500)
    if movil:
        await pg.mouse.wheel(0, 1); await pg.wait_for_timeout(1200)   # el 3D del móvil llega con el primer gesto
    H = await pg.evaluate("document.documentElement.scrollHeight")
    pantallas, y = [], 0
    poco_contraste = []
    while y < H:
        await pg.evaluate(f"window.scrollTo(0,{y})"); await pg.wait_for_timeout(450 if video else 250)
        png = await pg.screenshot()
        pantallas.append(huecos(png))
        poco_contraste += contraste_sobre_fondo(png, await pg.evaluate(JS_TEXTOS), 2 if movil else 1)
        y += h
        H = await pg.evaluate("document.documentElement.scrollHeight")
    await pg.evaluate("window.scrollTo(0,0)"); await pg.wait_for_timeout(600)
    modo = await pg.evaluate("document.documentElement.dataset.modo3d || ''")
    desborde = await pg.evaluate("document.documentElement.scrollWidth > window.innerWidth + 1")
    if not sufijo:
        await pg.screenshot(path=str(QA / f"{nombre}-completa.jpg"), full_page=True, type="jpeg", quality=70)
    errs = [e for e in errs if not any(i in e for i in IGNORAR) and not e.startswith('Failed to load resource')]
    await ctx.close()
    if video:
        v = next((QA / "_v").glob("*.webm"), None)
        if v: shutil.move(str(v), QA / f"video-{nombre}.webm")
        shutil.rmtree(QA / "_v", ignore_errors=True)
    caso = {"caso": nombre, "errores": errs, "desborde": desborde, "modo": modo, "pantallas_%contenido": pantallas, "contraste_sobre_fondo": sorted(set(poco_contraste))}
    if caso["contraste_sobre_fondo"]: falla(f"{nombre}: texto poco legible sobre lo que tiene detrás: {caso['contraste_sobre_fondo'][:5]}")
    RES["casos"].append(caso)
    print(f"{nombre}: modo={modo} desborde={desborde} errores={len(errs)} pantallas={pantallas}")
    if errs: falla(f"{nombre}: errores de consola: {errs[:3]}")
    if desborde: falla(f"{nombre}: desborde horizontal")
    vacias = [i + 1 for i, v in enumerate(pantallas) if v < 6]
    if vacias: falla(f"{nombre}: pantallas casi vacías (n.º {vacias}) — aprendizaje 019")
    return caso


async def accesibilidad(b, url, w, movil):
    ctx = await b.new_context(viewport={"width": w, "height": 812 if movil else 900}, is_mobile=movil, has_touch=movil, reduced_motion="reduce")
    pg = await ctx.new_page()
    await pg.goto(url, wait_until="load"); await pg.wait_for_timeout(1200)
    H = await pg.evaluate("document.documentElement.scrollHeight")
    for y in range(0, H, 500):
        await pg.evaluate(f"window.scrollTo(0,{y})"); await pg.wait_for_timeout(50)
    await pg.evaluate("window.scrollTo(0,0)"); await pg.wait_for_timeout(600)
    await pg.add_script_tag(content=AXE)
    v = await pg.evaluate("""async () => (await axe.run(document, { runOnly: ['wcag2a','wcag2aa','wcag21a','wcag21aa'] })).violations
        .map(v => ({ id: v.id, impacto: v.impact, n: v.nodes.length, ejemplo: v.nodes.slice(0,2).map(n => n.target.join(' ') + ' :: ' + (n.failureSummary||'').split('\\n').slice(1,2).join('')) }))""")
    foco = []
    for _ in range(12):
        await pg.keyboard.press("Tab")
        foco.append(await pg.evaluate("""() => { const e = document.activeElement; if (!e || e === document.body) return null;
          const s = getComputedStyle(e); return { txt: (e.getAttribute('aria-label') || e.innerText || e.tagName).trim().slice(0,30), visible: s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0 } }"""))
    await ctx.close()
    graves = [x for x in v if x["impacto"] in ("serious", "critical")]
    RES["casos"].append({"caso": f"axe-{w}", "fallos": v, "tab": foco})
    print(f"axe {w}: {len(v)} fallos ({len(graves)} graves) · tab: {[f['txt'] for f in foco if f][:6]}")
    if graves: falla(f"axe {w}: {[(x['id'], x['n'], x['ejemplo']) for x in graves]}")
    for x in v:
        if x not in graves: aviso(f"axe {w} (leve): {x['id']}")
    sin = [f["txt"] for f in foco if f and not f["visible"]]
    if sin: falla(f"teclado {w}: elementos sin contorno de foco visible: {sin[:4]}")
    if not any(foco): falla(f"teclado {w}: el tabulador no llega a ningún elemento")


def lighthouse(url):
    todos = []
    for i in range(3):
        out = QA / f"lighthouse-{i + 1}.json"
        subprocess.run(["npx", "lighthouse", url, "--quiet", "--form-factor=mobile", "--only-categories=performance,accessibility,seo",
                        "--chrome-flags=--headless=new --no-sandbox", "--output=json", f"--output-path={out}"],
                       cwd=ROOT, env={**__import__("os").environ, "CHROME_PATH": ruta_chrome() or ""}, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        r = json.loads(out.read_text()); a = r["audits"]
        res = {"rendimiento": round(r["categories"]["performance"]["score"] * 100), "LCP_s": round(a["largest-contentful-paint"]["numericValue"] / 1000, 2),
               "CLS": round(a["cumulative-layout-shift"]["numericValue"], 3), "TBT_ms": round(a["total-blocking-time"]["numericValue"]),
               "accesibilidad": round(r["categories"]["accessibility"]["score"] * 100), "seo": round(r["categories"]["seo"]["score"] * 100)}
        print(f"lighthouse móvil {i + 1}: {res}")
        todos.append(res)
    # el peor de las 3 pasadas en cada medida (puntuaciones: el mínimo; tiempos: el máximo)
    peor = {k: (min if k in ("rendimiento", "accesibilidad", "seo") else max)(r[k] for r in todos) for k in todos[0]}
    RES["lighthouse_peor"] = peor
    if peor["rendimiento"] < 85: falla(f"Lighthouse móvil: rendimiento {peor['rendimiento']} < 85")
    if peor["LCP_s"] >= 2.5: falla(f"Lighthouse móvil: LCP {peor['LCP_s']} s ≥ 2,5 s")


async def main():
    html = (ROOT / "dist" / "index.html").read_text()
    if "aggregateRating" in html: falla("Schema con aggregateRating (regla 3)")
    if "noindex" not in html: falla("falta <meta name=robots content=noindex> (muestra privada, regla 5)")
    RES["pendientes_en_amarillo"] = html.count('class="pendiente') + html.count("class=\"pendiente")
    with servidor("preview", 4173) as url:
        async with async_playwright() as pw:
            b = await pw.chromium.launch(executable_path=ruta_chrome(), args=["--no-sandbox", "--use-angle=metal", "--ignore-gpu-blocklist", "--enable-unsafe-swiftshader"])
            for w, h, movil in ((375, 812, True), (390, 844, True), (1440, 900, False)):
                for red in (False, True):
                    c = await recorre(b, url + "/", w, h, movil, red, video=w in (375, 1440))
                    if red and c["modo"] != "estatico": falla(f"{c['caso']}: con movimiento reducido el modo es «{c['modo']}» (debe ser estatico)")
                    if not red and w == 1440 and c["modo"] != "3d": falla(f"{c['caso']}: en escritorio el modo es «{c['modo']}» (debe ser 3d)")
            for w, h, movil in ((375, 812, True), (1440, 900, False)):
                c = await recorre(b, url + "/?fotogramas", w, h, movil, False, sufijo="-fotogramas")
                if c["modo"] not in ("fotogramas", "estatico"): falla(f"{c['caso']}: ?fotogramas no cambia de modo ({c['modo']})")
                pg = await b.new_page(viewport={"width": w, "height": h}, is_mobile=movil, has_touch=movil)
                await pg.goto(url + "/?fotogramas"); await pg.wait_for_timeout(800)
                if movil: await pg.mouse.wheel(0, 1)
                await pg.evaluate("window.scrollTo(0, innerHeight * 1.5)"); await pg.wait_for_timeout(1200)
                await pg.screenshot(path=str(QA / f"{w}-fotogramas.jpg"), type="jpeg", quality=70); await pg.close()
            for w, movil in ((375, True), (1440, False)):
                await accesibilidad(b, url + "/", w, movil)
            await b.close()
        if SIN_LH: aviso("Lighthouse NO se ha pasado (--sin-lighthouse): la puerta no cuenta como pasada")
        else: lighthouse(url + "/")
    RES["resultado"] = "VERDE" if not RES["fallos"] and not SIN_LH else "ROJO"
    (QA / "puerta.json").write_text(json.dumps(RES, ensure_ascii=False, indent=1))
    lh = RES.get("lighthouse_peor")
    md = [f"# Puerta de calidad — {RES['resultado']}", "",
          "| Comprobación | Resultado |", "|---|---|",
          *[f"| {c['caso']} | modo {c.get('modo', '—')} · errores {len(c.get('errores', []))} · desborde {'sí' if c.get('desborde') else 'no'} · pantallas {c.get('pantallas_%contenido', '')} |" for c in RES["casos"] if "modo" in c],
          f"| Lighthouse móvil (peor de 3) | {lh if lh else 'no pasado'} |",
          f"| Pendientes en amarillo en la portada generada | {RES['pendientes_en_amarillo']} |", "",
          "## Fallos", *([f"- {f}" for f in RES["fallos"]] or ["- ninguno"]), "",
          "## Avisos", *([f"- {a}" for a in RES["avisos"]] or ["- ninguno"]), "",
          "## A mano (Claude, antes de dar la puerta por pasada)",
          "- [ ] Cada dato visible está en FICHA.md con fuente; lo no confirmado, en amarillo.",
          "- [ ] Mínimos del Nivel de experiencia (≥ 4 poses, ≥ 1 interacción + táctil, ≥ 1 efecto React Bits/21st.dev adaptado, ≥ 3 secciones con GSAP): dónde está cada uno.",
          "- [ ] Capturas de ?fotogramas y de movimiento reducido miradas a ojo.",
          "- [ ] Ningún efecto que Joan ya vio se ha quitado."]
    (QA / "PUERTA.md").write_text("\n".join(md) + "\n")
    print(f"\nPUERTA: {RES['resultado']} · fallos: {len(RES['fallos'])} · avisos: {len(RES['avisos'])} → qa/PUERTA.md")
    sys.exit(0 if RES["resultado"] == "VERDE" else 1)

asyncio.run(main())
