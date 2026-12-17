#!/usr/bin/env python3
"""npm run laboratorio [-- variante] — PUERTA 1: el protagonista solo. 3 capturas (frente, tres cuartos, arriba) a 1440 y una a 375,
y un vídeo de 5 s del «cambio» (progreso 0→1→0). Salida: laboratorio/capturas/. Uso: npm run laboratorio [-- sufijo]"""
import asyncio, pathlib, shutil, sys
from playwright.async_api import async_playwright
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from _chrome import ruta_chrome  # noqa: E402
from servidor import servidor, ROOT  # noqa: E402

OUT = ROOT / "laboratorio" / "capturas"; OUT.mkdir(parents=True, exist_ok=True)
VAR = sys.argv[1] if len(sys.argv) > 1 else ""          # npm run laboratorio -- muela  → src/alternativa-muela.js
SUF = ("-" + VAR) if VAR else ""
QV = f"&variante={VAR}" if VAR else ""
ANG = [("1-desordenada", "yaw=0.35&elev=10&p=0.02&alto=0.5"), ("2-alineandose", "yaw=0.2&elev=8&p=0.5&alto=0.5"), ("3-perfecta", "yaw=0&elev=4&p=1&alto=0.5"), ("4-tres-cuartos", "yaw=0.75&elev=14&p=1&alto=0.5")]


async def main():
    with servidor("dev", 5198) as url:
        async with async_playwright() as pw:
            b = await pw.chromium.launch(executable_path=ruta_chrome(), args=["--no-sandbox", "--use-angle=metal", "--ignore-gpu-blocklist"])
            errs = []
            for nombre, qs in ANG:
                pg = await b.new_page(viewport={"width": 1440, "height": 900})
                pg.on("pageerror", lambda e: errs.append(str(e)))
                await pg.goto(f"{url}/laboratorio/?quieto=1&{qs}{QV}"); await pg.wait_for_function("window.listo === true", timeout=30000)
                await pg.wait_for_timeout(700)
                await pg.screenshot(path=str(OUT / f"lab{SUF}-{nombre}.png")); await pg.close()
            pg = await b.new_page(viewport={"width": 375, "height": 812}, device_scale_factor=2, is_mobile=True, has_touch=True)
            await pg.goto(f"{url}/laboratorio/?quieto=1&yaw=0.25&elev=8&p=1&alto=0.17{QV}"); await pg.wait_for_function("window.listo === true", timeout=30000)
            await pg.wait_for_timeout(700); await pg.screenshot(path=str(OUT / f"lab{SUF}-movil.png")); await pg.close()
            ctx = await b.new_context(viewport={"width": 1280, "height": 800}, record_video_dir=str(OUT / "_v"), record_video_size={"width": 1280, "height": 800})
            pg = await ctx.new_page(); pg.on("pageerror", lambda e: errs.append(str(e)))
            await pg.goto(f"{url}/laboratorio/?yaw=0.3&elev=10{QV}"); await pg.wait_for_function("window.listo === true", timeout=30000)
            await pg.wait_for_timeout(5600)
            await ctx.close()
            v = next((OUT / "_v").glob("*.webm"))
            shutil.move(str(v), OUT / f"lab{SUF}-cambio-5s.webm"); shutil.rmtree(OUT / "_v", ignore_errors=True)
            await b.close()
    print("capturas:", sorted(p.name for p in OUT.iterdir()))
    if errs:
        print("ERRORES:", errs); sys.exit(1)

asyncio.run(main())
