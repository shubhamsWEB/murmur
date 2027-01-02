#!/usr/bin/env python3
"""Packs what fly.py and solid.py took out of Blender for the site. Needs Pillow and numpy.

    python3 scripts/starling/pack.py RENDERED public/art/starling

The pictures go into sheets, ten to a row (bird-*.webp), the bird in the round into solid.bin and solid.webp.
"""
import gzip, json, math, os, struct, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

# Each 720x720 picture is scaled and placed so that the bird stands at the same spot in every cell, its feet at 107, 292.
# In the air its wings need more room on the left, so those cells start 24 to the left and are 252 wide.
K, X, Y, WIDE, WINGED, TALL = 0.74956, -152.83, -67.35, 228, 252, 300
MOVES = {"idle": [f"idle{i:02d}" for i in range(40)], "listen": [f"listen{i:02d}" for i in range(20)], "think": [f"think{i:02d}" for i in range(30)], "done": [f"done{i:02d}" for i in range(27)],
         "step": ["fly13", "fly14", "fly18", "fly19"], "fly": [f"fly{i:02d}" for i in range(20)]}


def pictures(rendered, out):
    for move, names in MOVES.items():
        wide = WINGED if names[0].startswith("fly") else WIDE
        across = min(10, len(names))
        sheet = Image.new("RGBA", (wide * across, TALL * -(-len(names) // 10)), (0, 0, 0, 0))
        for i, name in enumerate(names):
            src = Image.open(os.path.join(rendered, name + ".png")).convert("RGBa")      # colour weighted by how solid it is: no dark fringe
            ox = X + (24 if wide == WINGED else 0)
            big = src.transform((wide * 3, TALL * 3), Image.AFFINE, (1 / K / 3, 0, -ox / K, 0, 1 / K / 3, -Y / K), Image.BICUBIC)
            sheet.paste(big.resize((wide, TALL), Image.BOX).convert("RGBA"), ((i % 10) * wide, (i // 10) * TALL))
        sheet.save(os.path.join(out, f"bird-{move}.webp"), "WEBP", quality=84, method=6, alpha_quality=92)


# ---- Talking: the first ten frames of its waiting again, with the beak open a little, more and wide.
FINE = 8
BEAK = (150, 130, 222, 206)                   # the part of a cell that changes
OPEN = [(5, 10), (11, 21), (16, 32)]          # how far its upper half goes up and its lower half down, in degrees


def tip(cell):
    a = np.array(cell).astype(int); dark = (a[..., :3].mean(-1) < 95) & (a[..., 3] > 120)
    dark[:, :190] = False; dark[:168] = False; dark[200:] = False
    ys, xs = np.where(dark)
    return xs.max(), ys[xs >= xs.max() - 1].mean()


def opened(cell, home, up, down):
    at = tip(cell); dx, dy = at[0] - home[0], at[1] - home[1]
    place = lambda x, y: ((x + dx - BEAK[0]) * FINE, (y + dy - BEAK[1]) * FINE)
    big = cell.crop(BEAK).resize(((BEAK[2] - BEAK[0]) * FINE, (BEAK[3] - BEAK[1]) * FINE), Image.LANCZOS); w, h = big.size
    outline = [place(*p) for p in ((177.3, 174), (178.2, 169.5), (181, 165.8), (185, 164.4), (190, 166.2), (203.2, 174.3), (204, 176.3), (203, 178), (190, 182), (183, 183.2), (179, 181))]
    whole = Image.new("L", big.size, 0); ImageDraw.Draw(whole).polygon(outline, fill=255); whole = whole.filter(ImageFilter.GaussianBlur(FINE * 0.25))
    # Its head without the beak: the edge goes straight on across the gap, filled with the red beside it.
    a = np.array(big).astype(float); gap = np.array(whole) > 8; ys, _ = np.where(gap); head = a.copy()
    for y in range(ys.min(), ys.max() + 1):
        row = np.where(gap[y])[0]; x0, x1 = row.min(), row.max(); edge = (194.3 - (y / FINE + BEAK[1] - dy - 166) * 0.285 + dx - BEAK[0]) * FINE; beside = a[y, max(0, x0 - 6), :3]
        for x in range(x0, x1 + 1):
            if x <= edge: head[y, x, :3] = beside * (1 - 0.12 * (x - x0) / max(1, edge - x0)); head[y, x, 3] = 255
            else: head[y, x] = (*beside, 0)
    made = Image.fromarray(head.astype("uint8"), "RGBA"); hinge, end = place(180.6, 174.2), place(203.6, 176.3)

    def part(upper):
        cut = Image.new("L", big.size, 0); slope = math.atan2(end[1] - hinge[1], end[0] - hinge[0]); far = 60 * FINE; off = -h if upper else h
        a0 = (hinge[0] - math.cos(slope) * far, hinge[1] - math.sin(slope) * far); a1 = (hinge[0] + math.cos(slope) * far, hinge[1] + math.sin(slope) * far)
        ImageDraw.Draw(cut).polygon([a0, a1, (a1[0], a1[1] + off), (a0[0], a0[1] + off)], fill=255)
        piece = big.copy(); piece.putalpha(Image.fromarray(np.minimum(np.minimum(np.array(whole), np.array(cut)), np.array(big)[..., 3])))
        return piece.rotate(up if upper else -down, resample=Image.BICUBIC, center=hinge)

    def turned(k, degrees):
        r = math.radians(-degrees); x, y = (end[0] - hinge[0]) * k, (end[1] - hinge[1]) * k
        return hinge[0] + x * math.cos(r) - y * math.sin(r), hinge[1] + x * math.sin(r) + y * math.cos(r)
    mouth = Image.new("RGBA", big.size, (0, 0, 0, 0)); ImageDraw.Draw(mouth).polygon([hinge, turned(0.66, up), turned(0.60, -down)], fill=(112, 30, 30, 255))
    for piece in (mouth, part(False), part(True)): made.alpha_composite(piece)
    cell = cell.copy(); cell.paste(made.resize((BEAK[2] - BEAK[0], BEAK[3] - BEAK[1]), Image.BOX), BEAK[:2])
    return cell


def talking(out):
    idle = Image.open(os.path.join(out, "bird-idle.webp")).convert("RGBA")
    cells = [idle.crop((i * WIDE, 0, (i + 1) * WIDE, TALL)) for i in range(10)]
    sheet = Image.new("RGBA", (WIDE * 10, TALL * len(OPEN)), (0, 0, 0, 0))
    for row, (up, down) in enumerate(OPEN):
        for i, cell in enumerate(cells): sheet.paste(opened(cell, tip(cells[0]), up, down), (i * WIDE, row * TALL))
    sheet.save(os.path.join(out, "bird-talk.webp"), "WEBP", quality=86, method=6)


# ---- In the round. src/play/solid.js reads these, and knows them by these places.
JOINTS = ["Body", "Head", "Tuft", "Tail", "Leg_L", "Leg_R"]
LIGHTS = ["Coral", "CoralDeep", "Ink", "Eye", "Glint", "Blush", "Wing", "WingWave"]
SCALE, TILE = 12000, 64


def in_order(tris, n):
    """Triangles one beside the other, and points in the order they're first used: it packs better."""
    at = [[] for _ in range(n)]
    for i, t in enumerate(tris):
        for v in t: at[v].append(i)
    seen, out, new = [False] * len(tris), [], {}
    for first in range(len(tris)):
        if seen[first]: continue
        queue = [first]; seen[first] = True
        while queue:
            i = queue.pop(); out.append(tris[i])
            for v in tris[i]:
                for j in at[v]:
                    if not seen[j]: seen[j] = True; queue.append(j)
    for t in out:
        for v in t: new.setdefault(v, len(new))
    return [[new[v] for v in t] for t in out], sorted(new, key=new.get)


def solid(rendered, out):
    with open(os.path.join(rendered, "shape.json")) as f: parts = json.load(f)["parts"]
    points, normals, joints, heads, lights, opens, tris = [], [], [], [], [], [], []
    for p in sorted(parts, key=lambda p: p["material"] == "Blush"):                        # the blush lies on the body: drawn last
        order, keep = in_order(p["t"], len(p["p"])); k = len(points)
        tris += [[v + k for v in t] for t in order]
        for v in keep:
            points.append(p["p"][v]); normals.append(p["n"][v]); heads.append(p["w"][v]); opens.append(p["a"][v])
            lights.append(LIGHTS.index(p["material"])); joints.append(JOINTS.index("Body" if p["name"] == "Body" else p["joint"]))
    points, tris = np.round(np.array(points) * SCALE).astype("<i2"), np.array(tris).reshape(-1).astype("<u2")
    steps = lambda a: np.diff(a, axis=0, prepend=np.zeros_like(a[:1]))                      # each as what it adds to the one before
    raw = struct.pack("<HH", len(points), len(tris)) + steps(points).T.tobytes() + steps(tris).tobytes() + np.round(np.array(normals) * 127).astype("i1").T.tobytes()
    raw += bytes(joints) + bytes(round(w * 255) for w in heads) + bytes(lights) + bytes(round(a * 255) for a in opens)
    with open(os.path.join(out, "solid.bin"), "wb") as f: f.write(gzip.compress(raw, 9, mtime=0))

    sheet = Image.new("RGB", (TILE * len(LIGHTS), TILE)); c = (TILE * 4 - 1) / 2
    yy, xx = np.mgrid[0:TILE * 4, 0:TILE * 4]; x, y = (xx - c) / (c * 0.94), (yy - c) / (c * 0.94); past = np.maximum(1, np.hypot(x, y) / 0.975)   # past the ball's edge it goes on as at its edge
    for i, name in enumerate(LIGHTS):
        ball = np.asarray(Image.open(os.path.join(rendered, f"light-{name}.png")).convert("RGBA")).astype(float); size = len(ball)
        take = lambda v: np.clip((v / past * 0.5 + 0.5) * size - 0.5, 0, size - 1).round().astype(int)
        sheet.paste(Image.fromarray(ball[take(y), take(x), :3].reshape(TILE, 4, TILE, 4, 3).mean((1, 3)).round().astype("uint8")), (i * TILE, 0))
    sheet.save(os.path.join(out, "solid.webp"), "WEBP", quality=96, method=6)


if __name__ == "__main__":
    rendered, out = sys.argv[1:3]
    pictures(rendered, out); talking(out); solid(rendered, out)
    for name in sorted(os.listdir(out)): print(name, round(os.path.getsize(os.path.join(out, name)) / 1024), "KB")
