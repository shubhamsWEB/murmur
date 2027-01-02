# Takes the starling out of its Blender file, for the website to draw in the round (src/play/solid.js): its shape, trimmed,
# with its joints, and how the light falls on each of its materials. Run it after fly.py, which says how.
import json, math, os
import bpy
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree

# name: how much of it to keep, its joint and its material
PARTS = {
    "Body": (0.36, "Body", "Coral"), "Beak": (0.36, "Head", "Ink"), "Eye_L": (0.30, "Head", "Eye"), "Eye_R": (0.30, "Head", "Eye"),
    "Glint_L": (0.40, "Head", "Glint"), "Glint_R": (0.40, "Head", "Glint"), "GlintSmall_L": (0.30, "Head", "Glint"), "GlintSmall_R": (0.30, "Head", "Glint"),
    "Tail": (0.42, "Tail", "CoralDeep"), "Tuft": (0.50, "Tuft", "CoralDeep"),
    "Leg_L": (0.26, "Leg_L", "Ink"), "Leg_R": (0.26, "Leg_R", "Ink"), "Foot_L": (0.42, "Leg_L", "Ink"), "Foot_R": (0.42, "Leg_R", "Ink"),
    "Blush_L": (1.0, "Head", "Blush"), "Blush_R": (1.0, "Head", "Blush"),
}
MATERIALS = {"Coral": "ML_Coral", "CoralDeep": "ML_CoralDeep", "Ink": "ML_Ink", "Eye": "ML_Eye", "Glint": "ML_Glint", "Blush": "ML_Blush", "Wing": "Wing_Skin_Near", "WingWave": "Wing_Wave"}


def whole(o):
    """Its points, smooth normals, triangles, and how far each point goes with the head."""
    me = o.evaluated_get(scene.view_layers[0].depsgraph).to_mesh()
    me.calc_loop_triangles()
    turned = o.matrix_world.to_3x3().inverted().transposed()
    head = [0.0] * len(me.vertices)
    if len(o.vertex_groups):
        at = {g.name: g.index for g in o.vertex_groups}["Head"]
        head = [sum(g.weight for g in v.groups if g.group == at) / (sum(g.weight for g in v.groups) or 1.0) for v in me.vertices]
    return [o.matrix_world @ v.co for v in me.vertices], [(turned @ v.normal).normalized() for v in me.vertices], [tuple(t.vertices) for t in me.loop_triangles], head


def shape(out):
    """Writes shape.json: every part, trimmed, standing at rest, with how open each point is to the light."""
    pose(lean=0, head=0, legs=0, tail=0, tuft=0)
    parts = {name: whole(ob(name)) for name in PARTS}
    # What keeps the light off the rest: not the small things on its face, which would only leave smudges round them.
    points, faces = [], []
    for name, (p, _, t, _) in parts.items():
        if not name.startswith(("Blush", "Eye", "Glint", "Beak")):
            k = len(points); points += p; faces += [(a + k, b + k, c + k) for a, b, c in t]
    everything = BVHTree.FromPolygons(points, faces)
    rays = [(math.sqrt(u) * math.cos(a), math.sqrt(u) * math.sin(a), math.sqrt(1 - u)) for u, a in (((i + 0.5) / 160, i * 2.399963) for i in range(160))]

    def openness(p, n):
        t = n.orthogonal().normalized(); b = n.cross(t); hit = 0.0
        for x, y, z in rays:
            far = everything.ray_cast(p + n * 0.012, t * x + b * y + n * z, 2.2)[3]
            hit += 0.0 if far is None else 1.0 - (far / 2.2) ** 1.5
        return 1.0 - hit / len(rays)

    done = []
    for name, (keep, joint, material) in PARTS.items():
        pts, nor, tris, head = parts[name]
        me = bpy.data.meshes.new("starling-trim"); me.from_pydata([tuple(p) for p in pts], [], tris); me.update()
        o = bpy.data.objects.new("starling-trim", me); scene.collection.objects.link(o)
        if keep < 1:
            trim = o.modifiers.new("trim", "DECIMATE"); trim.ratio = keep; trim.use_collapse_triangulate = True
        scene.view_layers[0].update()
        less = o.evaluated_get(scene.view_layers[0].depsgraph).to_mesh(); less.calc_loop_triangles()
        # Each point that's left takes the rest from the nearest place on the untrimmed one.
        surface = BVHTree.FromPolygons(pts, tris)
        one = {"name": name, "joint": joint, "material": material, "p": [], "n": [], "w": [], "a": [], "t": [list(t.vertices) for t in less.loop_triangles]}
        for v in less.vertices:
            at, _, i, _ = surface.find_nearest(v.co)
            a, b, c = (pts[k] for k in tris[i]); u, w, d = b - a, c - a, at - a
            uu, uw, ww, du, dw = u.dot(u), u.dot(w), w.dot(w), d.dot(u), d.dot(w); by = uu * ww - uw * uw or 1e-12
            y, z = (ww * du - uw * dw) / by, (uu * dw - uw * du) / by
            share = lambda of: of[tris[i][0]] * (1 - y - z) + of[tris[i][1]] * y + of[tris[i][2]] * z
            n = share(nor).normalized()
            one["p"].append([round(k, 5) for k in v.co]); one["n"].append([round(k, 4) for k in n]); one["w"].append(round(share(head), 4)); one["a"].append(round(openness(at, n), 4))
        done.append(one)
        bpy.data.objects.remove(o); bpy.data.meshes.remove(me)
    os.makedirs(out, exist_ok=True)
    with open(os.path.join(out, "shape.json"), "w") as f:
        json.dump({"parts": done}, f)
    return sum(len(p["p"]) for p in done), sum(len(p["t"]) for p in done)


def light(out):
    """Writes light-*.png: a ball of each material, seen from the side the bird is seen from, under its lights."""
    FRAMES["fly02"]()          # makes the wings, and with them their materials
    for o in scene.objects:
        if o.type != "LIGHT":
            o.hide_render = True
    camera, middle, turn = scene.camera, Vector((0.05, 0, 1.15)), scene.camera.matrix_world.to_3x3().normalized()
    lens = bpy.data.cameras.new("starling-light"); lens.type = "ORTHO"; lens.ortho_scale = 1.0
    eye = bpy.data.objects.new("starling-light", lens); scene.collection.objects.link(eye)
    eye.matrix_world = Matrix.Translation(middle + turn @ Vector((0, 0, 9))) @ turn.to_4x4()
    rows, ring = 96, 192
    me = bpy.data.meshes.new("starling-ball")
    me.from_pydata([(0.5 * math.sin(math.pi * i / rows) * math.cos(TAU * j / ring), 0.5 * math.sin(math.pi * i / rows) * math.sin(TAU * j / ring), 0.5 * math.cos(math.pi * i / rows)) for i in range(rows + 1) for j in range(ring)], [],
                   [(i * ring + j, (i + 1) * ring + j, (i + 1) * ring + (j + 1) % ring, i * ring + (j + 1) % ring) for i in range(rows) for j in range(ring)])
    me.polygons.foreach_set("use_smooth", [True] * len(me.polygons)); me.update()
    ball = bpy.data.objects.new("starling-ball", me); ball.location = middle; scene.collection.objects.link(ball)
    scene.camera = eye
    r = scene.render
    r.film_transparent = True; r.resolution_x = r.resolution_y = 256; r.resolution_percentage = 100
    r.image_settings.file_format = "PNG"; r.image_settings.color_mode = "RGBA"; r.image_settings.color_depth = "16"
    os.makedirs(out, exist_ok=True)
    for name, source in MATERIALS.items():
        used = next((s.material for o in scene.objects for s in o.material_slots if s.material and s.material.name.split(".")[0] == source), None)
        me.materials.clear(); me.materials.append(used or bpy.data.materials[source])
        r.filepath = os.path.join(out, f"light-{name}.png")
        bpy.ops.render.render(write_still=True, scene=scene.name)
    scene.camera = camera
    bpy.data.objects.remove(ball); bpy.data.meshes.remove(me); bpy.data.objects.remove(eye); bpy.data.cameras.remove(lens)
    r.image_settings.color_depth = "8"
