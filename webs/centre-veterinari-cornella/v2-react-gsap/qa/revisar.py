#!/usr/bin/env python3
"""Revisión real de v2: capturas y vídeo del scroll a 375 y 1440 px, con y sin movimiento reducido.
Uso: python3 qa/revisar.py [url]   (por defecto http://localhost:4173/ con `npm run preview`)
Comprueba: errores de consola, desbordes horizontales (en 12 puntos del scroll) y qué archivos se descargan
(el 3D no debe descargarse en móvil ni en versión ligera)."""
import sys, pathlib, asyncio, json, shutil
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "scripts"))
from _chrome import lanzar  # noqa: E402

URL = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:4173/"
OUT = pathlib.Path(__file__).resolve().parent

CASOS = [("375", 375, 812, True), ("1440", 1440, 900, False)]

async def caso(b, nombre, w, h, movil, reducido):
    tag = f"{nombre}-{'reducido' if reducido else 'movimiento'}"
    vid = OUT / f"_tmp_{tag}"
    ctx = await b.new_context(viewport={"width": w, "height": h}, is_mobile=movil, has_touch=movil,
                              device_scale_factor=2 if movil else 1, reduced_motion="reduce" if reducido else "no-preference",
                              record_video_dir=str(vid), record_video_size={"width": w, "height": h})
    pg = await ctx.new_page()
    errs, pedidos = [], []
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("request", lambda r: pedidos.append(r.url))
    await pg.goto(URL, wait_until="networkidle")
    await pg.wait_for_timeout(1800)
    total = await pg.evaluate("document.documentElement.scrollHeight")
    desbordes = []
    # Scroll lento de arriba abajo (es lo que queda grabado en el vídeo)
    pasos = 70
    for i in range(pasos + 1):
        y = round((total - h) * i / pasos)
        if movil:
            await pg.evaluate(f"window.scrollTo(0,{y})")
        else:
            await pg.mouse.move(w * 0.4, h * 0.5)
            await pg.mouse.wheel(0, (total - h) / pasos)
        await pg.wait_for_timeout(130)
        if i % 6 == 0:
            over = await pg.evaluate("document.documentElement.scrollWidth > window.innerWidth + 1")
            if over: desbordes.append(y)
    await pg.wait_for_timeout(800)
    # Fotogramas del recorrido (lo que ve el usuario en pantalla) para la hoja de control
    await pg.evaluate("window.scrollTo(0,0)"); await pg.wait_for_timeout(900)
    frames = []
    total = await pg.evaluate("document.documentElement.scrollHeight")
    n = 10
    for i in range(n):
        y = round((total - h) * i / (n - 1))
        await pg.evaluate(f"window.scrollTo(0,{y})"); await pg.wait_for_timeout(700)
        p = OUT / f"_f_{tag}_{i}.png"; await pg.screenshot(path=str(p)); frames.append(p)
    await pg.evaluate("window.scrollTo(0,0)"); await pg.wait_for_timeout(600)
    await pg.screenshot(path=str(OUT / f"{tag}-completa.png"), full_page=True)
    tres_d = [u for u in pedidos if "Cross3D" in u]
    peso = await pg.evaluate("performance.getEntriesByType('resource').reduce((a,r)=>a+(r.transferSize||0),0) + (performance.getEntriesByType('navigation')[0]?.transferSize||0)")
    await ctx.close()
    v = next(vid.glob("*.webm"), None)
    if v: shutil.move(str(v), OUT / f"video-{tag}.webm")
    shutil.rmtree(vid, ignore_errors=True)
    errs = [e for e in errs if "google.com/maps" not in e]
    ok = not errs and not desbordes and (not tres_d if (movil or reducido) else True)
    return {"caso": tag, "ok": ok, "errores_consola": errs, "desbordes_en_y": desbordes,
            "descarga_3D": bool(tres_d), "kb_transferidos": round(peso / 1024), "fotogramas": [str(f) for f in frames]}

async def main():
    res = []
    async with async_playwright() as p:
        from _chrome import ruta_chrome
        b = await p.chromium.launch(executable_path=ruta_chrome(), args=["--no-sandbox", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"])
        for nombre, w, h, movil in CASOS:
            for red in (False, True):
                r = await caso(b, nombre, w, h, movil, red)
                print(("OK  " if r["ok"] else "MAL ") + json.dumps({k: v for k, v in r.items() if k != "fotogramas"}, ensure_ascii=False))
                res.append(r)
        await b.close()
    (OUT / "resultado.json").write_text(json.dumps(res, ensure_ascii=False, indent=1))
    from empaquetar import empaquetar
    empaquetar()
    sys.exit(0 if all(r["ok"] for r in res) else 1)

asyncio.run(main())
