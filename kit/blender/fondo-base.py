"""KIT WEB SELLER · fondo-base.py — fondos de ambiente por script con Blender (gratis), 3 estados con el mismo encuadre.
Sale de LowCort tools/fondos/habitacion.py, sin la habitación concreta: un «estudio» (suelo que sube en curva hasta la
pared, sin esquinas) con luz de ventana y luz cálida. Cada web lo copia y añade su geometría (mostrador, estantería…).

Uso:  /Applications/Blender.app/Contents/MacOS/Blender -b -P blender/fondo-base.py -- fondo.json
fondo.json (ejemplo):
  { "salida": "public/fondos", "ancho": 1600, "alto": 900, "muestras": 64,
    "estados": { "manana": {"pared": "#e9e4dc", "ventana": [1.0, 0.97, 0.92], "fuerza": 6, "calida": 0.2},
                 "tarde":  {"pared": "#e6d6c2", "ventana": [1.0, 0.8, 0.6],  "fuerza": 4, "calida": 0.6},
                 "noche":  {"pared": "#2a2a33", "ventana": [0.5, 0.6, 1.0],  "fuerza": 0.6, "calida": 1.0} } }
Salida: <salida>/fondo-<estado>-d.png (y -m.png en vertical 720×1560). Pásalos a WebP con: python3 scripts/a_webp.py
Lo generado se marca en la web como [FONDO 3D PROVISIONAL] (no es el local real)."""
import bpy, json, sys, math, os

args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
cfg = json.load(open(args[0])) if args else {"salida": "public/fondos", "ancho": 1600, "alto": 900, "muestras": 48,
       "estados": {"manana": {"pared": "#e9e4dc", "ventana": [1, 0.97, 0.92], "fuerza": 6, "calida": 0.2},
                   "noche": {"pared": "#2a2a33", "ventana": [0.5, 0.6, 1], "fuerza": 0.6, "calida": 1.0}}}
os.makedirs(cfg["salida"], exist_ok=True)


def hex_rgb(h):
    h = h.lstrip("#"); return tuple((int(h[i:i + 2], 16) / 255) ** 2.2 for i in (0, 2, 4)) + (1,)


bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = "CYCLES"; sc.cycles.samples = cfg.get("muestras", 64); sc.cycles.use_denoising = True
try:
    sc.cycles.device = "GPU"
except Exception:
    pass
sc.view_settings.view_transform = "AgX"

# Estudio: suelo que sube en curva hasta la pared (sin esquina), construido vértice a vértice
import bmesh
perfil = [(y, 0.0) for y in (-8, -4, 0, 2)]
perfil += [(2 + 2 * math.sin(math.radians(a)), 2 - 2 * math.cos(math.radians(a))) for a in range(6, 90, 6)]
perfil += [(4, z) for z in (2, 4, 8, 12)]
me = bpy.data.meshes.new("estudio"); bm = bmesh.new()
filas = [[bm.verts.new((x, y, z)) for (y, z) in perfil] for x in (-14, 14)]
for i in range(len(perfil) - 1):
    bm.faces.new((filas[0][i], filas[0][i + 1], filas[1][i + 1], filas[1][i]))
bm.to_mesh(me); bm.free()
for p in me.polygons: p.use_smooth = True
estudio = bpy.data.objects.new("estudio", me); sc.collection.objects.link(estudio)
mat = bpy.data.materials.new("pared"); mat.use_nodes = True
bsdf = mat.node_tree.nodes["Principled BSDF"]; bsdf.inputs["Roughness"].default_value = 0.9
estudio.data.materials.append(mat)

# Luces: ventana (área grande lateral) y lámpara cálida
bpy.ops.object.light_add(type="AREA", location=(-7, -1, 5)); ventana = bpy.context.object
ventana.data.size = 6; ventana.rotation_euler = (0, math.radians(-55), 0)
bpy.ops.object.light_add(type="POINT", location=(3, 1, 2.2)); lampara = bpy.context.object
lampara.data.color = (1, 0.72, 0.45); lampara.data.shadow_soft_size = 1.2

bpy.ops.object.camera_add(location=(0, -9, 1.8), rotation=(math.radians(84), 0, 0))
sc.camera = bpy.context.object; sc.camera.data.lens = 35

for nombre, e in cfg["estados"].items():
    bsdf.inputs["Base Color"].default_value = hex_rgb(e["pared"])
    ventana.data.color = tuple(e["ventana"]); ventana.data.energy = 120 * e["fuerza"]
    lampara.data.energy = 300 * e["calida"]
    for suf, (w, h) in (("d", (cfg["ancho"], cfg["alto"])), ("m", (720, 1560))):
        sc.render.resolution_x, sc.render.resolution_y = w, h
        sc.render.filepath = os.path.join(cfg["salida"], f"fondo-{nombre}-{suf}.png")
        bpy.ops.render.render(write_still=True)
        print("fondo", nombre, suf, "→", sc.render.filepath)
