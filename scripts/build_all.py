#!/usr/bin/env python3
"""Regenera TODO lo derivado de las plantillas. Lo ejecuta GitHub Actions en cada cambio
(y puedes ejecutarlo a mano): datos de ejemplo → vistas previas → panel/plantillas → miniaturas → control.
Uso: python3 scripts/build_all.py [--sin-capturas]"""
import sys, subprocess, shutil, pathlib, asyncio

ROOT = pathlib.Path(__file__).resolve().parent.parent
S = ROOT / "scripts"
sys.path.insert(0, str(S))


def run(*a):
    print("→", " ".join(a)); subprocess.run([sys.executable, *a], check=True, cwd=ROOT)


run(str(S / "gen_ejemplos.py"))
(ROOT / "previews").mkdir(exist_ok=True)
(ROOT / "panel" / "plantillas").mkdir(parents=True, exist_ok=True)
nombres = []
for f in sorted((ROOT / "datos-ejemplo").glob("*.json")):
    out = ROOT / "previews" / f"{f.stem}.html"
    run(str(S / "render.py"), str(f), str(out))
    shutil.copy(out, ROOT / "panel" / "plantillas" / out.name)
    nombres.append(f.stem)

if "--sin-capturas" not in sys.argv:
    from playwright.async_api import async_playwright
    from PIL import Image
    from _chrome import lanzar

    async def miniaturas():
        (ROOT / "panel" / "miniaturas").mkdir(exist_ok=True)
        (ROOT / "qa").mkdir(exist_ok=True)
        async with async_playwright() as p:
            b = await lanzar(p)
            ctx = await b.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
            pg = await ctx.new_page()
            for n in nombres:
                await pg.goto((ROOT / "previews" / f"{n}.html").as_uri()); await pg.wait_for_timeout(250)
                png = ROOT / "qa" / f"{n}-thumb.png"
                await pg.screenshot(path=str(png))
                Image.open(png).convert("RGB").resize((720, 450), Image.LANCZOS).save(
                    ROOT / "panel" / "miniaturas" / f"{n}.jpg", quality=82, optimize=True)
            await b.close()
    asyncio.run(miniaturas())
    run(str(S / "shots.py"), *nombres)  # falla (exit 1) si alguna plantilla se desborda o da errores
print("Listo:", len(nombres), "plantillas")
