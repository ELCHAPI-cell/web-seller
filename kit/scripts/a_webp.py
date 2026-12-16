#!/usr/bin/env python3
"""Convierte a WebP los PNG de una carpeta (fondos de Blender, capturas). Uso: python3 scripts/a_webp.py public/fondos [calidad]"""
import pathlib, sys
from PIL import Image
d = pathlib.Path(sys.argv[1]); q = int(sys.argv[2]) if len(sys.argv) > 2 else 70
for p in sorted(d.glob("*.png")):
    o = p.with_suffix(".webp"); Image.open(p).convert("RGB").save(o, "WEBP", quality=q, method=6); p.unlink()
    print(o.name, o.stat().st_size // 1024, "KB")
