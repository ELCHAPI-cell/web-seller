#!/usr/bin/env python3
"""Capturas de control (escritorio 1440 y móvil 375) + errores de consola.
Uso: python3 scripts/shots.py peluqueria taller-mecanico   (busca previews/<nombre>.html)
     python3 scripts/shots.py ruta/a/archivo.html           (cualquier HTML)"""
import sys, pathlib, asyncio
from playwright.async_api import async_playwright
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from _chrome import lanzar  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "qa"; OUT.mkdir(exist_ok=True)


async def main(names):
    fallos = 0
    async with async_playwright() as p:
        b = await lanzar(p)
        for n in names:
            f = pathlib.Path(n) if n.endswith(".html") else ROOT / "previews" / f"{n}.html"
            stem = f.stem
            for label, w, h, mob in [("desk", 1440, 900, False), ("mob", 375, 812, True)]:
                ctx = await b.new_context(viewport={"width": w, "height": h}, is_mobile=mob, reduced_motion="reduce")
                pg = await ctx.new_page()
                errs = []
                pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
                pg.on("pageerror", lambda e: errs.append(str(e)))
                await pg.goto(f.resolve().as_uri())
                await pg.wait_for_timeout(300)
                over = await pg.evaluate("document.documentElement.scrollWidth > window.innerWidth + 1")
                await pg.screenshot(path=str(OUT / f"{stem}-{label}.png"), full_page=True)
                errs = [e for e in errs if "google.com/maps" not in e and "ERR_" not in e]
                ok = not over and not errs
                fallos += 0 if ok else 1
                print(("OK  " if ok else "MAL ") + f"{stem} {label} · desbordamiento: {over} · errores: {errs or 'ninguno'}")
                await ctx.close()
        await b.close()
    sys.exit(1 if fallos else 0)

asyncio.run(main(sys.argv[1:]))
