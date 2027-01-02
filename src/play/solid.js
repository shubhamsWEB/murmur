import { sitePath } from "../Parts";

// The starling in the round, for when it flies. It's the app's own 3D model, trimmed (public/art/starling/solid.bin), and
// a picture of how the light falls on a ball of each of its materials (solid.webp), so that from any side it looks the way
// its pictures do. Its wings are made anew for every frame: they bend, twist and fold. Its shadow is on the page behind it.
//
// Everything's in the model's own measures: x is ahead, y to its left, z up, and it's 2.6 tall. Angles are in degrees.

const LIGHTS = 8, WING = 6, WING_WAVE = 7;         // solid.webp, side by side
const MID = [0, 0, 1];                             // what it turns about
const FOCAL = 849.5;                               // how big the camera makes it: one unit, one unit away, in px at size 1
/** From what it's seen: the camera the pictures were taken with, its right, up and back, and where it stands. */
const EYE = [[0.7808688, 0.624695, 0], [-0.1057677, 0.1322096, 0.9855627], [0.6156761, -0.7695952, 0.1693109]], STANDS = [6.584599, -8.0807495, 2.8977647];
/** The way it faces in its pictures, when 0 is out of the page, 90 to the right and 180 into the page. */
export const FACES = 51.34;
/** Its middle, seen from its feet, in px at size 1. */
const MIDDLE = { x: 2.5, y: -81 };
const DEPTH = 760;                                 // how far you are from the page, in px: halfway to you it's twice as big

const rad = Math.PI / 180, TAU = Math.PI * 2;
const mix = (a, b, t) => a + (b - a) * t;
const limit = (v, least = 0, most = 1) => Math.max(least, Math.min(most, v));
const smooth = (t) => { const x = limit(t); return x * x * (3 - 2 * x); };

// ---- Sums with matrices (column by column) and points.
const mul = (a, b) => { const o = []; for (let c = 0; c < 16; c += 4) for (let r = 0; r < 4; r++) o.push(a[r] * b[c] + a[4 + r] * b[c + 1] + a[8 + r] * b[c + 2] + a[12 + r] * b[c + 3]); return o; };
const move = (x, y, z) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1];
const turn = (axis, degrees) => {
  const c = Math.cos(degrees * rad), s = Math.sin(degrees * rad);
  return axis === "x" ? [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1] : axis === "y" ? [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1] : [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
};
const about = ([x, y, z], m) => mul(mul(move(x, y, z), m), move(-x, -y, -z));
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const put = (m, [x, y, z]) => [m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]];
const unit = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const level = (a, n) => { const d = dot(a, n); return unit([a[0] - n[0] * d, a[1] - n[1] * d, a[2] - n[2] * d]); };   // what of it lies across n
const spin = (v, k, angle) => { const c = Math.cos(angle), s = Math.sin(angle), w = cross(k, v), d = dot(k, v) * (1 - c); return [v[0] * c + w[0] * s + k[0] * d, v[1] * c + w[1] * s + k[1] * d, v[2] * c + w[2] * s + k[2] * d]; };

const VIEW = [EYE[0][0], EYE[1][0], EYE[2][0], 0, EYE[0][1], EYE[1][1], EYE[2][1], 0, EYE[0][2], EYE[1][2], EYE[2][2], 0, -dot(EYE[0], STANDS), -dot(EYE[1], STANDS), -dot(EYE[2], STANDS), 1];
const SEEN = EYE.map((axis) => dot(axis, [MID[0] - STANDS[0], MID[1] - STANDS[1], MID[2] - STANDS[2]]));                // its middle, from the camera

/** How its joints are, for a way of holding itself: body, head, tuft, tail and legs. `lean`: forward. `legs`: 0 standing, 1
 * tucked away. */
function joints({ yaw, pitch, roll, lean, rise, head, look, tail, tuft, legs }) {
  const whole = about(MID, mul(mul(turn("z", yaw - FACES), turn("y", -pitch)), turn("x", roll)));
  const body = mul(whole, mul(move(0, 0, rise), about(MID, turn("y", lean))));
  const top = mul(body, about([0.16, 0, 1.3], mul(turn("y", -head), turn("z", look))));
  const leg = (side, back) => mul(body, mul(move(-0.06 * legs, 0, 0.1 * legs), about([0.03, 0.235 * side, 0.33], turn("y", 74 * legs * back))));
  return [body, top, mul(top, about([0.15, 0, 2.28], turn("y", -tuft))), mul(body, about([-0.62, 0, 1], turn("y", -tail))), leg(1, 0.86), leg(-1, 1)];
}
/** How far the tip of its beak is from its middle, right and down, in px at size 1. */
function beak([, top], near) {
  const p = put(VIEW, put(top, [1.36, 0, 1.55])).map((v, i) => v + SEEN[i] * (1 / near - 1));
  return [(p[0] / -p[2] + SEEN[0] / SEEN[2]) * FOCAL, (p[1] / p[2] - SEEN[1] / SEEN[2]) * FOCAL];
}
const folded = { root: -10, tip: -6, twist: 0, fold: 0.3, sweep: 14 };
const AT_REST = { yaw: FACES, pitch: 0, roll: 0, lean: 0, rise: 0, head: 0, look: 0, tail: 0, tuft: 0, legs: 0, right: folded, left: folded };
const STANDING = beak(joints(AT_REST), 1);

// ---- The wings.
const ROWS = 22, RING = 18, STEPS = 40, TUBE = 7, BONES = 20, SKIN = ROWS * RING, POINTS = SKIN + STEPS * TUBE;
const LONG = 1.34, WIDE = 0.7, THICK = 0.085, WAVE = 0.048;
const around = Array.from({ length: RING }, (_, j) => { const a = (TAU * j) / RING, s = Math.sin(a); return [0.5 - 0.5 * Math.cos(a), Math.sign(s) * Math.abs(s) ** 0.82]; });
/** The sides of something with that many rows and that many points to a ring. */
const sides = (rows, ring, from) => { const out = []; for (let i = 0; i < rows - 1; i++) for (let j = 0; j < ring; j++) { const a = from + i * ring + j, b = from + i * ring + ((j + 1) % ring); out.push(a, b, b + ring, a, b + ring, a + ring); } return out; };

/** One wing. `side`: -1 is its right one, 1 its left. */
class Wing {
  constructor(side) { Object.assign(this, { side, at: new Float32Array(POINTS * 3), out: new Float32Array(POINTS * 3) }); }

  /** `root`, `tip`: how high it points there. `twist`: its front edge up. `fold`: 0 spread out, 1 along its side. */
  shape({ root, tip, twist, fold, sweep }) {
    const { side } = this, f = smooth(fold), scale = mix(1, 0.7, fold);
    // Which way it goes, bone by bone: along it, across it to the back, and out of its upper side.
    const bones = [];
    let p = [mix(0.1, 0.56, f), side * mix(0.5, 0.58, f), mix(1.24, 0.86, f)];
    for (let i = 0; i <= BONES; i++) {
      const s = i / BONES, up = mix(root, tip, s ** 1.35) * rad, sw = (sweep + 16 * s) * rad;
      let t = unit([-Math.sin(sw), side * Math.cos(up) * Math.cos(sw), Math.sin(up) * Math.cos(sw)]), c = level([-1, 0, 0], t), n = unit(cross(t, c)).map((v) => v * -side);
      if (n[2] < 0 && Math.abs(up) < 80 * rad) n = n.map((v) => -v);
      const tw = twist * rad * (0.35 + 0.65 * s) * side;
      c = spin(c, t, tw);
      n = spin(n, t, tw);
      if (f > 0) {
        // Towards lying along its side, pointing back.
        const ft = unit([-1, side * mix(0.7, -0.52, s), 0.05 * s]), fc = level([0, side * -0.12, 1], ft);
        let fn = unit(cross(ft, fc));
        if (dot(cross(t, c), n) * dot(cross(ft, fc), fn) < 0) fn = fn.map((v) => -v);
        // One turn takes the one to the other: part of it, here.
        const m = (r, q) => ft[r] * t[q] + fc[r] * c[q] + fn[r] * n[q], axis = [m(2, 1) - m(1, 2), m(0, 2) - m(2, 0), m(1, 0) - m(0, 1)];
        const angle = Math.atan2(Math.hypot(...axis), m(0, 0) + m(1, 1) + m(2, 2) - 1) * f, k = unit(axis);
        [t, c, n] = [t, c, n].map((v) => spin(v, k, angle));
      }
      bones.push([p, t, c, n]);
      p = [p[0] + (t[0] * LONG * scale) / BONES, p[1] + (t[1] * LONG * scale) / BONES, p[2] + (t[2] * LONG * scale) / BONES];
    }
    // A slice of it, `s` along: where its points are, `q` from the front edge to the back one and `h` above its middle.
    const slice = (s) => {
      const i = Math.min(BONES - 1, Math.floor(s * BONES)), k = s * BONES - i, [o, , c, n] = bones[i].map((v, j) => { const w = bones[i + 1][j]; return [mix(v[0], w[0], k), mix(v[1], w[1], k), mix(v[2], w[2], k)]; });
      const wide = WIDE * Math.sqrt(scale) * mix(0.66, 1, smooth(s / 0.42)) * Math.sqrt(Math.max(0, 1 - limit((s - 0.5) / 0.5) ** 2.3));
      const frill = 0.055 * Math.abs(Math.sin(Math.PI * (s * 3.05 + 0.02))) * smooth((s - 0.06) / 0.2) * limit((1 - s) / 0.12) * (1 - 0.6 * fold);
      const thick = THICK * mix(1, 0.62, s) * Math.sqrt(Math.max(0, 1 - limit((s - 0.72) / 0.28) ** 2.6)) * mix(1, 0.7, fold), cup = 0.8 * wide * mix(1, 0.55, fold);
      return { thick, point: (q, h) => { const a = (q - 0.36) * wide + frill * smooth((q - 0.45) / 0.55), b = cup * q * (1 - q) + h - 0.06 * wide; return [o[0] + c[0] * a + n[0] * b, o[1] + c[1] * a + n[1] * b, o[2] + c[2] * a + n[2] * b]; } };
    };
    const { at, out } = this;
    for (let i = 0; i < ROWS; i++) {
      const { thick, point } = slice((i / (ROWS - 1)) * 0.999);
      for (let j = 0; j < RING; j++) at.set(point(around[j][0], thick * around[j][1]), (i * RING + j) * 3);
    }
    for (let i = 0; i < ROWS; i++) for (let j = 0; j < RING; j++) {
      const a = Math.max(0, i - 1) * RING + j, b = Math.min(ROWS - 1, i + 1) * RING + j, c = i * RING + ((j + RING - 1) % RING), d = i * RING + ((j + 1) % RING), v = (x, y) => [at[y * 3] - at[x * 3], at[y * 3 + 1] - at[x * 3 + 1], at[y * 3 + 2] - at[x * 3 + 2]];
      out.set(unit(cross(v(c, d), v(a, b))).map((x) => x * -this.side), (i * RING + j) * 3);
    }
    // The white wave, along it on its upper side.
    let mids = Array.from({ length: STEPS }, (_, i) => { const k = i / (STEPS - 1), { thick, point } = slice(mix(0.14, 0.86, k)); return point(0.44 + 0.155 * Math.cos(TAU * 2 * k), thick + 0.018); });
    let across = null;
    for (let i = 0; i < STEPS; i++) {
      const m = mids[i], a = mids[Math.max(0, i - 1)], b = mids[Math.min(STEPS - 1, i + 1)], along = unit([b[0] - a[0], b[1] - a[1], b[2] - a[2]]);
      across = level(across ?? (Math.abs(along[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]), along);
      const up = cross(along, across), end = (Math.min(i, STEPS - 1 - i) * 0.03) / WAVE, r = WAVE * Math.sqrt(Math.max(0, 1 - limit(1 - end) ** 2)) + 1e-4;
      for (let j = 0; j < TUBE; j++) {
        const c = Math.cos((TAU * j) / TUBE), s = Math.sin((TAU * j) / TUBE), n = [across[0] * c + up[0] * s, across[1] * c + up[1] * s, across[2] * c + up[2] * s], o = (SKIN + i * TUBE + j) * 3;
        at.set([m[0] + n[0] * r, m[1] + n[1] * r, m[2] + n[2] * r], o);
        out.set(n, o);
      }
    }
  }
}

// ---- Drawing.
const SHAPES = `attribute vec3 at;attribute vec3 out_;attribute vec4 is;uniform mat4 joints[6];uniform mat4 view;uniform mat4 lens;uniform vec3 nearer;varying vec3 n;varying vec2 of;
void main(){mat4 j=joints[int(is.x+.5)];if(is.y>0.)j=joints[0]*(1.-is.y)+joints[1]*is.y;vec4 p=view*(j*vec4(at,1.));p.xyz+=nearer;n=mat3(view)*(mat3(j)*out_);of=is.zw;gl_Position=lens*p;}`;
const LIT = `precision mediump float;varying vec3 n;varying vec2 of;uniform sampler2D light;uniform float side;
void main(){vec3 d=normalize(n);if(d.z<0.)d.xy=normalize(d.xy);vec2 uv=vec2((of.x+.5+d.x*side*.47)/${LIGHTS}.,.5-d.y*.47);gl_FragColor=vec4(texture2D(light,uv).rgb*mix(.7,1.,of.y),1.);}`;
const SOLID = `precision mediump float;void main(){gl_FragColor=vec4(1.);}`;
const SHEET = `attribute vec2 at;varying vec2 uv;uniform vec4 where_;void main(){uv=at*.5+.5;gl_Position=vec4(where_.xy+at*where_.zw,0.,1.);}`;
const SOFT = `precision mediump float;varying vec2 uv;uniform sampler2D shape;uniform vec3 soft;
void main(){float a=0.;for(int i=0;i<20;i++){float k=float(i)+.5,r=sqrt(k/20.)*soft.x,t=k*2.399963;a+=texture2D(shape,uv+vec2(cos(t),sin(t))*r,soft.z).r;}a*=soft.y/20.;gl_FragColor=vec4(vec3(.055,.05,.045)*a,a);}`;

/** Its canvas, in px where the starling is as big as on a computer, and where in it the starling's middle is. */
const BOX = 440, IN = { x: 0.5, y: 0.39 };
/** What its outline is cut out of for the shadow, in px of the page and of the picture. */
const CUT = 300, FINE = 256;

class Solid {
  ready = false;

  /** Fetches the model and gets everything ready to draw, some time before it's needed. Says whether it is: without WebGL,
   * or where that would be slow, it never is. */
  async load() {
    this.canvas = document.createElement("canvas");
    this.canvas.className = "sprite-solid";
    this.canvas.setAttribute("aria-hidden", "true");
    try {
      const file = async (name) => { const answer = await fetch(sitePath(`art/starling/solid.${name}`), { priority: "low" }); if (!answer.ok) throw new Error(answer.status); return answer; };
      const [raw, light] = await Promise.all([
        file("bin").then((answer) => new Response(answer.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),
        file("webp").then((answer) => answer.blob()).then((blob) => createImageBitmap(blob)),
      ]);
      await new Promise((go) => (window.requestIdleCallback ?? setTimeout)(go, { timeout: 1500 }));
      this.build(raw, light);
      this.draw(AT_REST, { box: 16, at: { x: 8, y: 8 }, size: 0.1, shade: { x: 0, y: 0, soft: 4, dark: 0.1 } });   // the first time takes longest
      this.ready = true;
    } catch { /* then it flies in pictures */ }
    return this.ready;
  }

  build(raw, light) {
    const gl = (this.gl = this.canvas.getContext("webgl", { antialias: true, powerPreference: "low-power", failIfMajorPerformanceCaveat: true }));
    if (!gl) throw new Error("no WebGL");
    this.canvas.addEventListener("webglcontextlost", () => { this.ready = false; });
    const program = (vertex, fragment, names) => {
      const p = gl.createProgram();
      for (const [kind, text] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) { const s = gl.createShader(kind); gl.shaderSource(s, text); gl.compileShader(s); gl.attachShader(p, s); }
      ["at", "out_", "is"].forEach((name, i) => gl.bindAttribLocation(p, i, name));
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
      return Object.assign({ p }, ...names.map((name) => ({ [name]: gl.getUniformLocation(p, name) })));
    };
    this.lit = program(SHAPES, LIT, ["joints", "view", "lens", "nearer", "light", "side"]);
    this.plain = program(SHAPES, SOLID, ["joints", "view", "lens", "nearer"]);
    this.sheet = program(SHEET, SOFT, ["where_", "shape", "soft"]);
    const buffer = (data, kind = gl.ARRAY_BUFFER, use = gl.STATIC_DRAW) => { const b = gl.createBuffer(); gl.bindBuffer(kind, b); gl.bufferData(kind, data, use); return b; };

    // The body, as scripts/starling/pack.py packs it: points and triangles each as what they add to the one before.
    const [n, m] = new Uint16Array(raw, 0, 2), steps = new Int16Array(raw, 4, n * 3), at = new Float32Array(n * 3), tri = new Uint16Array(raw.slice(4 + n * 6, 4 + n * 6 + m * 2)), rest = new Uint8Array(raw, 4 + n * 6 + m * 2), turned = new Int8Array(raw, 4 + n * 6 + m * 2, n * 3), out = new Float32Array(n * 3), is = new Float32Array(n * 4);
    for (let k = 0; k < 3; k++) for (let i = 0, v = 0; i < n; i++) { v = ((v + steps[k * n + i]) << 16) >> 16; at[i * 3 + k] = v / 12000; out[i * 3 + k] = turned[k * n + i] / 127; }
    for (let i = 1; i < m; i++) tri[i] += tri[i - 1];
    for (let i = 0; i < n; i++) is.set([rest[n * 3 + i], rest[n * 4 + i] / 255, rest[n * 5 + i], rest[n * 6 + i] / 255], i * 4);
    this.body = { at: buffer(at), out: buffer(out), is: buffer(is), tri: buffer(tri, gl.ELEMENT_ARRAY_BUFFER), count: m };
    const skin = sides(ROWS, RING, 0), wave = sides(STEPS, TUBE, SKIN), kind = new Float32Array(POINTS * 4);
    for (let i = 0; i < POINTS; i++) kind.set([0, 0, i < SKIN ? WING : WING_WAVE, 1], i * 4);
    this.wings = [-1, 1].map((side) => ({ wing: new Wing(side), at: buffer(POINTS * 12, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW), out: buffer(POINTS * 12, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW), is: buffer(kind), tri: buffer(new Uint16Array([...skin, ...wave]), gl.ELEMENT_ARRAY_BUFFER), count: skin.length + wave.length }));
    this.corners = buffer(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]));

    const texture = (fill) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); fill(); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; };
    this.light = texture(() => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, light));
    this.shape = texture(() => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, FINE, FINE, 0, gl.RGBA, gl.UNSIGNED_BYTE, null));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    this.aside = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.aside);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.shape, 0);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.depthFunc(gl.LEQUAL);
  }

  /** Puts it on a stage, with its feet at x, y and `z` px out of the page, over its shadow. `hold`: the way it holds itself
   * (aloft.js). `size`: as for its pictures. `room`: how big everything is here, 1 on a computer. `side`: 1 when the light
   * comes as it does in its pictures, -1 when they're mirrored. Says how far its beak is from where it is on the ground, and
   * how many times bigger it got. */
  show(stage, hold, { x, y, z, size, room, side }) {
    const { canvas } = this, near = DEPTH / (DEPTH - z), box = Math.round(BOX * room), mid = { x: x + MIDDLE.x * size * side, y: y + MIDDLE.y * size };
    if (canvas.parentNode !== stage) stage.append(canvas);
    canvas.style.visibility = "";
    canvas.style.transform = `translate(${(mid.x - box * IN.x).toFixed(1)}px, ${(mid.y - box * IN.y).toFixed(1)}px)`;
    this.draw(hold, { box, at: { x: box * IN.x, y: box * IN.y }, size, near, side, shade: { x: z * 0.13, y: z * 0.4, soft: 5 * room + z * 0.07, dark: 0.28 * smooth(z / 50) * (1 - z / 900) } });
    const now = beak(joints(hold), near);
    return { near, x: (now[0] - STANDING[0] * side) * size, y: (now[1] - STANDING[1]) * size };
  }
  /** Takes it off again. */
  away(stage) { if (this.canvas?.parentNode === stage) this.canvas.style.visibility = "hidden"; }

  /** Draws it in a square of `box` px, its middle at `at`. `size`: as for its pictures. `near`: how many times bigger for
   * being nearer. `shade`: how far under it its shadow is, in px, how soft and how dark. */
  draw(hold, { box: css, at, size, near = 1, side = 1, shade = null }) {
    const { gl, canvas, wings } = this, dpr = Math.min(2, window.devicePixelRatio || 1), px = Math.round(css * dpr);
    if (canvas.width !== px) { canvas.width = canvas.height = px; canvas.style.width = canvas.style.height = `${css}px`; }
    const bones = new Float32Array(joints(hold).flat()), nearer = SEEN.map((v) => v * (1 / near - 1));
    [hold.right, hold.left].forEach((how, i) => {
      const { wing, ...buffers } = wings[i];
      wing.shape(how);
      for (const name of ["at", "out"]) { gl.bindBuffer(gl.ARRAY_BUFFER, buffers[name]); gl.bufferSubData(gl.ARRAY_BUFFER, 0, wing[name]); }
    });
    // Its middle comes at x, y of a picture `box` px wide.
    const lens = (box, x, y, k) => { const f = (2 * FOCAL * k) / box, cx = SEEN[0] / -SEEN[2], cy = SEEN[1] / -SEEN[2], ox = (2 * x) / box - 1, oy = 1 - (2 * y) / box; return new Float32Array([f, 0, 0, 0, 0, f, 0, 0, f * cx - ox, f * cy - oy, -1.2, -1, 0, 0, -4.4, 0]); };
    const shapes = (to, box, x, y, k) => {
      gl.useProgram(to.p);
      gl.uniformMatrix4fv(to.joints, false, bones);
      gl.uniformMatrix4fv(to.view, false, VIEW);
      gl.uniformMatrix4fv(to.lens, false, lens(box, x, y, k));
      gl.uniform3fv(to.nearer, nearer);
      for (const one of [...wings, this.body]) {
        for (const [i, name, many] of [[0, "at", 3], [1, "out", 3], [2, "is", 4]]) { gl.bindBuffer(gl.ARRAY_BUFFER, one[name]); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, many, gl.FLOAT, false, 0, 0); }
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, one.tri);
        gl.drawElements(gl.TRIANGLES, one.count, gl.UNSIGNED_SHORT, 0);
      }
    };
    gl.clearColor(0, 0, 0, 0);
    if (shade) {
      // Its outline, set aside to be laid on the page softly.
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.aside);
      gl.viewport(0, 0, FINE, FINE);
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
      gl.clear(gl.COLOR_BUFFER_BIT);
      shapes(this.plain, CUT, CUT / 2, CUT / 2, size / near);
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, px, px);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    if (shade) {
      gl.useProgram(this.sheet.p);
      gl.enable(gl.BLEND);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.shape);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.uniform1i(this.sheet.shape, 0);
      gl.uniform4f(this.sheet.where_, (2 * (at.x + shade.x)) / css - 1, 1 - (2 * (at.y + shade.y)) / css, CUT / css, CUT / css);
      // The softer, the coarser a copy of the outline does.
      gl.uniform3f(this.sheet.soft, shade.soft / CUT, shade.dark, Math.log2((dpr * CUT) / FINE) + Math.max(0, Math.log2((shade.soft * FINE) / CUT / 3)));
      gl.bindBuffer(gl.ARRAY_BUFFER, this.corners);
      gl.enableVertexAttribArray(0); gl.disableVertexAttribArray(1); gl.disableVertexAttribArray(2);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.disable(gl.BLEND);
    }
    gl.enable(gl.DEPTH_TEST);
    gl.useProgram(this.lit.p);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.light);
    gl.uniform1i(this.lit.light, 0);
    gl.uniform1f(this.lit.side, side);
    shapes(this.lit, css, at.x, at.y, size);
  }
}

export const solid = new Solid();
