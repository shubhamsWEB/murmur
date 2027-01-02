# Gives the starling wings and takes its pictures, from the app's own Blender file (starling-live.blend).
#
# It stands without wings: the white wave on its side is where one lies folded. In the air that wave is on the wing. The
# wings are made here, point by point for every frame, so they bend, twist and fold; the rest is the bird's own rig.
#
# It works on a full copy of the scene, so that the file stays as it is. In Blender, with the file open: New Scene > Full
# Copy, and call it SCENE. Then, in its Python console, for the pictures, and for the bird in the round (solid.py):
#
#   exec(open("scripts/starling/fly.py").read())
#   render(FRAMES, "/tmp/starling")
#   exec(open("scripts/starling/solid.py").read())
#   shape("/tmp/starling"); light("/tmp/starling")
#
# And outside it, to put all that on the site:
#
#   python3 scripts/starling/pack.py /tmp/starling public/art/starling
import math, os
import bpy
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree

SCENE = "Starling flying"
scene = bpy.data.scenes[SCENE]
TAU = math.tau
rad = math.radians


def ob(name):
    return next((o for o in scene.objects if o.name.split(".")[0] == name), None)


arm = ob("Starling_Live")
REST = {n: bpy.data.objects[n].matrix_world.copy() for n in ("Leg_L", "Leg_R", "Foot_L", "Foot_R")}   # from the scene it was copied from
MID = Vector((0.0, 0.0, 1.0))   # what the body turns about
mix = lambda a, b, t: a + (b - a) * t
clamp = lambda v, a=0.0, b=1.0: max(a, min(b, v))
smooth = lambda t: (lambda x: x * x * (3 - 2 * x))(clamp(t))


def about(point, turn):
    return Matrix.Translation(point) @ turn.to_4x4() @ Matrix.Translation(-point)


def material(name, color, rough, glow=0.0):
    m = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    b.inputs["Base Color"].default_value = (*color, 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Specular IOR Level"].default_value = 0.5
    b.inputs["Emission Color"].default_value = (*color, 1)
    b.inputs["Emission Strength"].default_value = glow
    return m


def put_mesh(name, verts, faces, mat):
    me = bpy.data.meshes.new(name)
    me.from_pydata([tuple(v) for v in verts], [], faces)
    me.polygons.foreach_set("use_smooth", [True] * len(me.polygons))
    me.materials.append(mat)
    me.update()
    o = ob(name)
    if o is None:
        o = bpy.data.objects.new(name, me)
        scene.collection.objects.link(o)
    else:
        old, o.data = o.data, me
        if old.users == 0:
            bpy.data.meshes.remove(old)
    return o


LINE = [Vector(p.co[:3]) for p in bpy.data.objects["Wave_R"].data.splines[0].points] or [p.co.copy() for p in bpy.data.objects["Wave_R"].data.splines[0].bezier_points]


def side_wave(side, k):
    """A place on the wave it has when it stands, from the back (0) to the front."""
    x = clamp(k) * (len(LINE) - 1); i = min(len(LINE) - 2, int(x)); p = LINE[i].lerp(LINE[i + 1], x - i)
    return Vector((p.x, abs(p.y) * side, p.z * 0.971 + 0.026))


_body = bpy.data.objects["Body"]
SKIN = BVHTree.FromPolygons([_body.matrix_world @ v.co for v in _body.data.vertices], [tuple(f.vertices) for f in _body.data.polygons])


class Wing:
    """One wing. side: -1 is the near one, 1 the far one. Angles in degrees: root and tip, how high each part points;
    twist, the front edge up; fold, 0 spread to 1 lying along the body."""
    LONG, WIDE, THICK = 1.34, 0.70, 0.085

    def __init__(self, side, root, tip, twist=0.0, fold=0.0, sweep=14.0, long=1.0):
        self.side, self.fold, self.twist, self.sweep = side, clamp(fold), twist, sweep
        self.root, self.tip = root, tip
        self.scale = long * mix(1.0, 0.70, self.fold)
        f = smooth(self.fold)
        self.shoulder = Vector((mix(0.10, 0.56, f), side * mix(0.50, 0.58, f), mix(1.24, 0.86, f)))
        self.line = [self.shoulder.copy()]
        self.frames = []
        n = 26
        for i in range(n + 1):
            s = i / n
            f = self.frame(s)
            self.frames.append(f)
            if i < n:
                self.line.append(self.line[-1] + f[0] * (self.LONG * self.scale / n))

    def frame(self, s):
        side, up = self.side, rad(mix(self.root, self.tip, s ** 1.35))
        sw = rad(self.sweep + 16 * s)
        t = Vector((-math.sin(sw), side * math.cos(up) * math.cos(sw), math.sin(up) * math.cos(sw))).normalized()
        c = Vector((-1, 0, 0))
        c = (c - t * c.dot(t)).normalized()          # from the front edge to the back one
        nrm = (t.cross(c) * -side).normalized()       # out of its upper side
        if nrm.z < 0 and abs(up) < rad(80):
            nrm = -nrm
        tw = Matrix.Rotation(rad(self.twist) * (0.35 + 0.65 * s) * side, 3, t)
        open_ = Matrix((t, tw @ c, tw @ nrm)).transposed()
        # Folded: along the flank, pointing back, its upper side outward.
        ft = Vector((-1, side * mix(0.70, -0.52, s), mix(0.0, 0.05, s))).normalized()
        fc = Vector((0, side * -0.12, 1)); fc = (fc - ft * fc.dot(ft)).normalized()
        fn = ft.cross(fc).normalized()
        if fn.y * side < 0:
            fn = -fn
        shut = Matrix((ft, fc, fn)).transposed()
        if (open_.determinant() < 0) != (shut.determinant() < 0):
            shut = Matrix((ft, fc, -fn)).transposed()
        flip = -1 if open_.determinant() < 0 else 1
        qa = Matrix((open_.col[0], open_.col[1], open_.col[2] * flip)).transposed().to_quaternion()
        qb = Matrix((shut.col[0], shut.col[1], shut.col[2] * flip)).transposed().to_quaternion()
        q = qa.slerp(qb, smooth(self.fold)).to_matrix()
        return q.col[0].copy(), q.col[1].copy(), (q.col[2] * flip).copy()

    def width(self, s):
        body = mix(0.66, 1.0, smooth(s / 0.42))
        end = math.sqrt(max(0.0, 1 - clamp((s - 0.5) / 0.5) ** 2.3))
        return self.WIDE * self.scale ** 0.5 * body * end

    def at(self, s, q, h=0.0):
        """A place on it: s along it, q across it (0 the front edge, 1 the back), h above its middle surface."""
        n = len(self.frames) - 1
        i = min(n - 1, int(s * n)); k = s * n - i
        p = self.line[i].lerp(self.line[i + 1], k)
        t, c, u = (self.frames[i][j].lerp(self.frames[i + 1][j], k).normalized() for j in range(3))
        w = self.width(s)
        # Three soft feathers along the back edge.
        frill = 0.055 * abs(math.sin(math.pi * (s * 3.05 + 0.02))) * smooth((s - 0.06) / 0.2) * clamp((1 - s) / 0.12) * (1 - 0.6 * self.fold)
        across = (q - 0.36) * w + frill * smooth((q - 0.45) / 0.55)
        cup = 0.20 * w * (4 * q * (1 - q)) * mix(1, 0.55, self.fold)
        return p + c * across + u * (cup + h - 0.06 * w)

    def thick(self, s):
        return self.THICK * mix(1.0, 0.62, s) * math.sqrt(max(0.0, 1 - clamp((s - 0.72) / 0.28) ** 2.6)) * mix(1, 0.7, self.fold)

    def mesh(self, name, mat):
        rows, ring = 34, 30
        verts, faces = [], []
        for i in range(rows):
            s = i / (rows - 1) * 0.999
            for j in range(ring):
                a = TAU * j / ring
                q = 0.5 - 0.5 * math.cos(a)
                h = self.thick(s) * math.copysign(abs(math.sin(a)) ** 0.82, math.sin(a))
                verts.append(self.at(s, q, h))
        for i in range(rows - 1):
            for j in range(ring):
                a, b = i * ring + j, i * ring + (j + 1) % ring
                faces.append((a, b, b + ring, a + ring))
        tip = len(verts); verts.append(self.at(1.0, 0.36, 0))
        last = (rows - 1) * ring
        faces += [(last + j, last + (j + 1) % ring, tip) for j in range(ring)]
        self.skin = BVHTree.FromPolygons(verts, faces)
        return put_mesh(name, verts, faces, mat)

    def wave(self, name, mat, under=False):
        """The wave from its side, drawn along the wing."""
        steps, ring, r = 72, 12, 0.048
        mids = []
        for i in range(steps):
            k = i / (steps - 1)
            s = mix(0.14, 0.86, k)
            q = 0.44 + 0.155 * math.cos(TAU * 2 * k)
            p = self.at(s, q, (self.thick(s) + 0.018) * (-1 if under else 1))
            near = smooth((self.fold - 0.4) / 0.42)
            if near > 0:   # on its way back to being the one on its side: on whatever is outermost there, wing or body
                over = p.lerp(side_wave(self.side, 1 - k), near)
                hits = [h[0].y for h in (t.ray_cast(Vector((over.x, self.side * 3, over.z)), Vector((0, -self.side, 0))) for t in (self.skin, SKIN)) if h[0]]
                if hits:
                    over.y = self.side * (max(abs(y) for y in hits) + 0.012)
                p = p.lerp(over, smooth(near * 2.2))
            mids.append(p)
        for _ in range(2):
            mids = [mids[0]] + [(mids[i - 1] + mids[i] * 2 + mids[i + 1]) / 4 for i in range(1, steps - 1)] + [mids[-1]]
        verts, faces, side = [], [], None
        for i, m in enumerate(mids):
            along = (mids[min(steps - 1, i + 1)] - mids[max(0, i - 1)]).normalized()
            side = along.orthogonal() if side is None else side - along * side.dot(along)   # carried along, so the tube never twists
            side = side.normalized(); up = along.cross(side)
            e = min(i, steps - 1 - i) * (mids[1] - mids[0]).length
            rr = r * math.sqrt(max(0.0, 1 - clamp(1 - e / r) ** 2)) + 1e-4
            for j in range(ring):
                a = TAU * j / ring
                verts.append(m + (side * math.cos(a) + up * math.sin(a)) * rr)
        for i in range(steps - 1):
            for j in range(ring):
                a, b = i * ring + j, i * ring + (j + 1) % ring
                faces.append((a, b, b + ring, a + ring))
        return put_mesh(name, verts, faces, mat)


def move(obj, m):
    """Moves every point of a mesh made here."""
    obj.matrix_world = m


def pose(lean=18.0, rise=0.0, head=None, tail=0.0, tuft=14.0, legs=1.0, near=None, far=None, squash=0.0, look=0.0):
    """Stands the bird the way it is in one frame. lean: forward, in degrees. legs: 0 standing, 1 tucked away."""
    for t in arm.animation_data.nla_tracks:
        t.mute = True
    arm.animation_data.action = None
    for pb in arm.pose.bones:
        pb.matrix_basis = Matrix.Identity(4)
    bpy.context.view_layer.update()
    wide = 1 + squash * 0.5
    body = Matrix.Translation((0, 0, rise)) @ about(MID, Matrix.Rotation(rad(lean), 3, "Y")) @ about(Vector((0, 0, 0.25)), Matrix.Diagonal((wide, wide, 1 - squash)))
    bones = arm.pose.bones

    def put(name, m):
        bones[name].matrix = m @ bones[name].bone.matrix_local
        scene.view_layers[0].update()
    put("Body", body)
    level = (lean * 0.66 if head is None else head)
    neck = Vector((0.16, 0, 1.3))
    headm = body @ about(neck, Matrix.Rotation(rad(-level), 3, "Y") @ Matrix.Rotation(rad(look), 3, "Z"))
    put("Head", headm)
    put("Tuft", headm @ about(Vector((0.15, 0, 2.28)), Matrix.Rotation(rad(-tuft), 3, "Y")))
    put("Tail", body @ about(Vector((-0.62, 0, 1.0)), Matrix.Rotation(rad(-tail), 3, "Y")))
    for n in REST:
        o = ob(n)
        hip = Vector((0.03, 0.235 if n.endswith("L") else -0.235, 0.33))
        back = 1.0 if n.endswith("R") else 0.86
        o.matrix_world = body @ Matrix.Translation((-0.06 * legs, 0, 0.10 * legs)) @ about(hip, Matrix.Rotation(rad(74 * legs * back), 3, "Y")) @ REST[n]
    for w, name in ((near, "Near"), (far, "Far")):
        for part in ("Wing", "Wave"):
            o = ob(f"{part}_{name}")
            if o:
                o.hide_render = w is None
        if w is None:
            continue
        shade = smooth(w.fold)
        mat = material(f"Wing_Skin_{name}", tuple(mix(a, b, shade) for a, b in zip((0.86, 0.108, 0.08), (1.0, 0.147, 0.112))), 0.5)
        for o in (w.mesh(f"Wing_{name}", mat), w.wave(f"Wave_{name}", material("Wing_Wave", (1.0, 0.93, 0.87), 0.4, 0.22))):
            move(o, body)
    for n in ("Wave_L", "Wave_R", "WaveCap_L_a", "WaveCap_L_b", "WaveCap_R_a", "WaveCap_R_b"):
        ob(n).hide_render = near is not None
    for o in scene.objects:
        if o.name.split(".")[0].rstrip("0123456789_") in ("Done_Check", "Done_Check_Joint", "Think_Dot", "Live_Pulse", "Cyclorama"):
            o.hide_render = True
    scene.view_layers[0].update()


def beat(u, high=70.0, low=-30.0, lag=0.11, tuck=0.26):
    """Both wings at a moment of the beat, u from 0 to 1: high at 0, down by about 0.42, and back up a little folded."""
    def turn(x):
        x = x % 1.0
        return 0.5 * (x / 0.42) if x < 0.42 else 0.5 + 0.5 * (x - 0.42) / 0.58
    at = lambda x: mix(low, high, 0.5 + 0.5 * math.cos(TAU * turn(x)))
    root, tip = at(u), at(u - lag)
    down = math.sin(TAU * turn(u))          # 1 in the middle of the downstroke, -1 in the middle of the way up
    twist = -20 * down
    fold = tuck * max(0.0, -down) ** 1.4
    return [Wing(side, root, root + (tip - root) * 1.25, twist, fold, sweep=12 + 22 * max(0.0, -down)) for side in (-1, 1)], down


FRAMES = {}
for i in range(10):
    def flap(u=i / 10):
        (near, far), down = beat(u)
        lift = 0.055 * math.sin(TAU * (u - 0.16))
        pose(lean=20 - 3 * down, rise=lift + 0.02, tail=-4 + 7 * down, tuft=16 + 6 * math.sin(TAU * (u - 0.3)), near=near, far=far)
    FRAMES[f"fly{i:02d}"] = flap


def both(root, tip, twist=0.0, fold=0.0, sweep=14.0):
    return {"near": Wing(-1, root, tip, twist, fold, sweep), "far": Wing(1, root, tip, twist, fold, sweep)}


FRAMES.update({
    # In the air without beating: gliding, and coming down with the wings swept back.
    "fly10": lambda: pose(lean=18, rise=0.03, tail=2, tuft=18, **both(9, -8, 13, 0.04, 10)),
    "fly11": lambda: pose(lean=20, rise=0.0, tail=5, tuft=24, **both(4, -14, 13, 0.04, 10)),
    "fly12": lambda: pose(lean=33, rise=0.0, head=22, tail=6, tuft=30, **both(8, -6, 15, 0.10, 34)),
    # Leaving: it crouches, opens up and jumps.
    "fly13": lambda: pose(lean=7, legs=0, squash=0.10, tail=-4, tuft=2, **both(-10, -6, 0, 0.74)),
    "fly14": lambda: pose(lean=4, legs=0, squash=0.05, tail=-10, tuft=-4, **both(34, 20, 6, 0.36)),
    "fly15": lambda: pose(lean=8, rise=0.06, legs=0.25, squash=-0.06, tail=-14, tuft=8, **both(66, 52, 10, 0.06)),
    # Arriving: it leans back, wings high and feet out, then folds them away.
    "fly16": lambda: pose(lean=-12, rise=0.05, head=-8, legs=-0.32, tail=-18, tuft=-6, **both(62, 74, 24, 0, 2)),
    "fly17": lambda: pose(lean=-5, rise=0.02, head=-4, legs=-0.14, tail=-12, tuft=-4, **both(26, 44, 16, 0.10, 8)),
    "fly18": lambda: pose(lean=6, legs=0, squash=0.08, tail=-4, tuft=6, **both(20, 12, 6, 0.48)),
    "fly19": lambda: pose(lean=2, legs=0, squash=0.03, tail=0, tuft=0, **both(-10, -6, 0, 0.86)),
    # Standing, to lay the others over the pictures there already are.
    "stand": lambda: pose(lean=0, head=0, legs=0, tail=0, tuft=0),
})


def clip(track, frame):
    """One frame of a move that's in the file, without the rings on the floor."""
    pose(lean=0, head=0, legs=0, tail=0, tuft=0)
    for pb in arm.pose.bones:
        pb.matrix_basis = Matrix.Identity(4)
    for t in arm.animation_data.nla_tracks:
        t.mute = t.name != track
    for o in scene.objects:
        if o.name.startswith(("Done_Check", "Think_Dot")):
            o.hide_render = False
    scene.frame_set(frame)


for name, track, step, count in (("idle", "Idle", 3, 40), ("listen", "Listening", 3, 20), ("think", "Thinking", 3, 30), ("done", "Done", 2, 27)):
    for i in range(count):
        FRAMES[f"{name}{i:02d}"] = lambda track=track, frame=1 + i * step: clip(track, frame)


def settings(size=720):
    r = scene.render
    r.film_transparent = True
    cam = scene.camera.data
    cam.sensor_fit = "HORIZONTAL"
    cam.sensor_width = 36.0 * 1.5          # 720 wide at the same scale as the 480 of the other moves
    r.resolution_x = r.resolution_y = 720
    r.resolution_percentage = round(100 * size / 720)
    r.image_settings.file_format = "PNG"
    r.image_settings.color_mode = "RGBA"


def render(names, out, size=720):
    settings(size)
    os.makedirs(out, exist_ok=True)
    for n in names:
        FRAMES[n]()
        scene.render.filepath = os.path.join(out, n + ".png")
        bpy.ops.render.render(write_still=True, scene=scene.name)
    return len(names)
