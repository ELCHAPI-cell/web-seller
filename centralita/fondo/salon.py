"""Salón propio para el fondo del dashboard (geometría 100 % nuestra, sin fotos de terceros).
Uso: python3 salon.py <salida.png> <dia|tarde> [muestras] [ancho]
"""
import bpy, math, sys, random
OUT, MODO = sys.argv[1], sys.argv[2]
N = int(sys.argv[3]) if len(sys.argv) > 3 else 64
W = int(sys.argv[4]) if len(sys.argv) > 4 else 1920
random.seed(3)
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
S.render.engine = 'CYCLES'; S.cycles.samples = N; S.cycles.use_denoising = True
S.cycles.device = 'CPU'; S.render.resolution_x = W; S.render.resolution_y = round(W * 9 / 16)
S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'AgX - Medium High Contrast' if MODO == 'tarde' else 'None'
S.cycles.max_bounces = 6

def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c] + [1]

def mat(n, col, rug=.85, emi=None, fuerza=0, sheen=0):
    m = bpy.data.materials.new(n); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = lin(col); b.inputs['Roughness'].default_value = rug
    if sheen: b.inputs['Sheen Weight'].default_value = sheen
    if emi: b.inputs['Emission Color'].default_value = lin(emi); b.inputs['Emission Strength'].default_value = fuerza
    return m

PARED = mat('pared', '#d9d2c7', .9); PARED2 = mat('pared2', '#cfc6b9', .9)
SUELO = mat('suelo', '#b59a7c', .45); NOGAL = mat('nogal', '#5a3d2a', .55); ROBLE = mat('roble', '#b98c63', .5)
TELA = mat('sofa', '#8f8b84', .95, sheen=.6); COJ1 = mat('coj1', '#3b3a38', .95, sheen=.5); COJ2 = mat('coj2', '#c9b9a2', .95, sheen=.5)
CERA = mat('ceramica', '#e8e2d8', .35); NEGRO = mat('negro', '#2a2622', .4); HOJA = mat('hoja', '#4d6b3c', .6)
PANTALLA = mat('pantalla', '#cbbfae', .9, '#ffcf96', 6 if MODO == 'tarde' else 0, sheen=.3)
LIBRO = [mat('l%d' % i, c, .8) for i, c in enumerate(['#8a5a3c', '#d6cbb8', '#3f4a44', '#b4876a', '#2f2b28'])]

def caja(n, loc, dim, m, bisel=.015, seg=4):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc); o = bpy.context.object
    o.name = n; o.dimensions = dim; bpy.ops.object.transform_apply(scale=True)
    if bisel:
        b = o.modifiers.new('b', 'BEVEL'); b.width = bisel; b.segments = seg
    o.data.materials.append(m); return o

def blando(n, loc, dim, m, r=.08, sub=3, rot=(0, 0, 0)):
    o = caja(n, loc, dim, m, r, 6)
    s = o.modifiers.new('s', 'SUBSURF'); s.levels = s.render_levels = sub
    o.rotation_euler = rot; bpy.ops.object.shade_smooth(); return o

def cil(n, loc, r, h, m, v=48):
    bpy.ops.mesh.primitive_cylinder_add(vertices=v, radius=r, depth=h, location=loc); o = bpy.context.object
    o.name = n; o.data.materials.append(m); bpy.ops.object.shade_smooth(); return o

# x derecha, y fondo, z arriba. Pared del fondo en y=3.2
caja('suelo', (0, 0, -.05), (14, 12, .1), SUELO, 0)
caja('pared', (0, 3.3, 1.6), (14, .2, 3.4), PARED, 0)
caja('paredI', (-4.6, 0, 1.6), (.2, 12, 3.4), PARED2, 0)
caja('techo', (0, 0, 3.3), (14, 12, .1), PARED, 0)
# panel central con juntas
for i in range(4):
    caja('panel%d' % i, (-1.05 + i * .7, 3.17, 1.55), (.69, .04, 2.6), PARED, .004)
# dos estanterías empotradas de nogal
for sx in (-2.55, 2.35):
    w = 1.5 if sx < 0 else 1.9
    caja('fondoEst', (sx, 3.16, 1.6), (w, .05, 3.2), NOGAL, 0)
    for z in (0.02, 0.7, 1.35, 2.0, 2.75, 3.18):
        caja('balda', (sx, 3.0, z), (w, .32, .04), NOGAL, .006)
    caja('latI', (sx - w / 2, 3.0, 1.6), (.04, .34, 3.2), NOGAL, .006)
    caja('latD', (sx + w / 2, 3.0, 1.6), (.04, .34, 3.2), NOGAL, .006)
# libros y objetos
x = -3.15
for i in range(9):
    h = random.uniform(.2, .3); caja('libro', (x, 3.0, 1.37 + h / 2), (.045, .22, h), random.choice(LIBRO), .004); x += .055
cil('jarron', (-2.1, 3.0, 2.12), .08, .2, CERA); caja('caja', (2.6, 3.0, 2.08), (.5, .25, .12), ROBLE, .01)
cil('altavoz', (2.4, 3.0, 0.88), .09, .32, NEGRO)
for i in range(4):
    caja('lib2', (1.75 + i * .05, 3.0, 2.85), (.04, .2, .22), random.choice(LIBRO), .004)
# planta colgante en la estantería izquierda
cil('maceta', (-2.9, 3.0, 2.86), .08, .14, CERA)
for i in range(40):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=random.uniform(.025, .045), location=(-2.9 + random.uniform(-.18, .18), 2.95 + random.uniform(-.1, .1), 2.9 - random.uniform(0, .75)))
    o = bpy.context.object; o.scale = (1.6, .5, 1); o.data.materials.append(HOJA); bpy.ops.object.shade_smooth()
# sofá
blando('base', (0, 1.85, .25), (3.2, 1.0, .34), TELA, .06)
blando('resp', (0, 2.27, .62), (3.2, .26, .62), TELA, .1)
blando('brI', (-1.68, 1.85, .45), (.24, 1.0, .5), TELA, .09)
blando('brD', (1.68, 1.85, .45), (.24, 1.0, .5), TELA, .09)
for i in (-.78, .78):
    blando('asiento', (i, 1.75, .5), (1.52, .82, .18), TELA, .08)
blando('c1', (-1.15, 2.05, .78), (.5, .16, .48), COJ1, .16, rot=(0, .12, 0))
blando('c2', (-.6, 2.07, .75), (.46, .15, .44), COJ2, .16, rot=(0, -.08, 0))
blando('c3', (1.2, 2.05, .78), (.5, .16, .48), COJ1, .16, rot=(0, -.1, 0))
for px in (-1.5, 1.5):
    for py in (1.45, 2.25):
        cil('pata', (px, py, .04), .025, .08, NEGRO)
# mesa de centro de roble con cantos redondeados
blando('mesa', (0, .55, .4), (2.2, .75, .08), ROBLE, .035, 2)
for px in (-.85, .85):
    blando('pataM', (px, .55, .18), (.16, .62, .36), ROBLE, .03, 2)
cil('jarronM', (-.2, .55, .54), .09, .2, CERA)
for i in range(14):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.03, location=(-.2 + random.uniform(-.12, .12), .55 + random.uniform(-.08, .08), .7 + random.uniform(0, .18)))
    o = bpy.context.object; o.scale = (1.5, .6, 1); o.data.materials.append(HOJA)
caja('librosM', (.35, .5, .47), (.42, .3, .06), LIBRO[1], .01)
# lámpara de pie de arco
cil('baseL', (2.5, 1.6, .02), .18, .03, NEGRO)
cil('palo', (2.5, 1.6, .95), .012, 1.9, NEGRO)
bpy.ops.mesh.primitive_cone_add(vertices=48, radius1=.26, radius2=.17, depth=.34, location=(2.25, 1.6, 1.78))
o = bpy.context.object; o.data.materials.append(PANTALLA); bpy.ops.object.shade_smooth()
if MODO == 'tarde':
    bpy.ops.object.light_add(type='POINT', location=(2.25, 1.6, 1.68)); L = bpy.context.object.data
    L.energy = 260; L.color = (1, .78, .52); L.shadow_soft_size = .2
# alfombra
blando('alfombra', (0, 1.0, .01), (4.2, 2.8, .015), mat('alf', '#c8bcaa', 1, sheen=.4), .01, 1)

# luz: ventana grande a la izquierda (fuera de cuadro) + cielo
w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True
bg = w.node_tree.nodes['Background']
bg.inputs[0].default_value = lin('#e9eef2' if MODO == 'dia' else '#6b4a3a'); bg.inputs[1].default_value = .6 if MODO == 'dia' else .08
bpy.ops.object.light_add(type='AREA', location=(-4.4, .8, 1.8), rotation=(0, math.radians(90), 0))
A = bpy.context.object.data; A.size = 3.2; A.size_y = 2.2; A.shape = 'RECTANGLE'
A.energy = 2600 if MODO == 'dia' else 300; A.color = (1, .97, .92) if MODO == 'dia' else (1, .62, .38)
bpy.data.objects['paredI'].hide_render = True  # la ventana: la luz entra por la izquierda
if MODO == 'tarde':
    bpy.ops.object.light_add(type='AREA', location=(0, -2, 3.2)); B = bpy.context.object.data; B.size = 4; B.energy = 60; B.color = (1, .8, .6)

bpy.ops.object.camera_add(location=(0, -4.6, 1.25), rotation=(math.radians(88), 0, 0))
cam = bpy.context.object; cam.data.lens = 30; S.camera = cam
cam.data.dof.use_dof = True; cam.data.dof.focus_distance = 6.2; cam.data.dof.aperture_fstop = 5.6
S.render.filepath = OUT; S.render.image_settings.file_format = 'PNG'
bpy.ops.render.render(write_still=True)
print('OK', OUT)
