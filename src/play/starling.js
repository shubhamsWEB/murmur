import { sitePath } from "../Parts";
import { Aloft } from "./aloft";
import { Clock } from "./clock";
import { solid } from "./solid";

// The starling on the stage. It does the work where you can see it: flies, hops along an edge, carries a file, looks up
// while it thinks, and talks. Its four moves are the app's own, packed ten frames to a row; for talking, the first ten
// frames of its waiting are there again with the beak open a little, more and wide. It stands without wings: the white
// wave on its side is where they lie folded, and in the air they carry it. It flies in the round (solid.js, aloft.js), out of
// the page and back into it; where that can't be drawn, in pictures. Places are in the stage's own pixels, whatever size the
// stage is drawn at, and `x`, `y` is where its feet are. There's only one of it: along.js.

const WIDE = 228, WINGED = 252, TALL = 300, FEET = [107, 292], MIDDLE = 104;
/** Each move's frames, how many a second, and whether it goes round. */
const MOVES = { idle: [40, 10, true], listen: [20, 10, true], think: [30, 10, true], done: [27, 15, false] };
const IN_THE_AIR = 5;   // the frame of its hop with both feet off the ground
/** Its flying pictures, for where it can't be in the round: one beat of the wings in ten, then gliding, coming down,
 * leaving and arriving. */
export const WINGS = { beat: 10, glide: 10, droop: 11, dive: 12, crouch: 13, open: 14, leap: 15, flare: 16, reach: 17, half: 18, shut: 19 };
/** Those with its feet on the ground, which are always needed: in a sheet of their own. */
const STEPS = [WINGS.crouch, WINGS.open, WINGS.half, WINGS.shut];
const SHUTS = 75;       // how long each of the last two takes, in ms
const OPEN = [0, 0, 1, 1, 2, 2, 2, 3, 3, 3];   // how far its beak opens, by how loud it is
const AT_PERCH = 0.42;

// Waiting comes with the page, the other moves once the rest of it has loaded (stage.css draws each when <html>
// has its class): flying first, then the others. Until then the bird does everything the way it waits.
const learnt = { idle: true };
let learning = false;
function learn() {
  if (learning) return;
  learning = true;
  const fetchSheet = (move) => {
    const sheet = new Image();
    sheet.src = sitePath(`art/starling/bird-${move}.webp`);
    return sheet.decode().then(() => { learnt[move] = true; document.documentElement.classList.add(`bird-${move}`); }, () => {});
  };
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Never more than four at a time: on a slow connection a voice must still get through.
  Promise.all([fetchSheet("step"), calm || solid.load().then((ready) => ready || fetchSheet("fly"))])
    .then(() => { for (const move of ["talk", "listen", "done", "think"]) fetchSheet(move); });
}

/** How far out of the page it is on its way, from 0 to 1 and back: out it goes at once, and back in gently. */
export const bump = (u) => 6.75 * u * (1 - u) ** 2;

export class Starling {
  /** `along`: how far along the top edge of its laptop or window (data-at="lid") it waits, or `perch`, which says where.
   * `waits`: how big it is there. `clock`: the time it lives by. */
  constructor({ along = 0.89, waits = AT_PERCH, perch } = {}, clock = new Clock()) {
    this.clock = clock;
    this.along = along;
    this.place = perch;
    this.waits = waits;
    this.stopped = 0;     // counts up when the scene changes: whatever was under way gives up
    Object.assign(this, { x: 0, y: 0, size: waits, left: along > 0.5, tilt: 0, air: false, carrying: false, bare: false, flying: null, move: "idle", since: 0, loud: null, bob: 0 });
    Object.assign(this, { hidden: false, wing: null, turned: null, landed: -1e6 });   // `hidden`: it's elsewhere on the page
    Object.assign(this, { aloft: null, z: 0 });   // in the air, how it holds itself, and how far out of the page it is
  }

  /** The elements it's drawn with: its sheets, its shadow and what it carries. */
  attach(stage) {
    this.stage = stage;
    this.el = stage.querySelector(".sprite");
    this.sheets = [...stage.querySelectorAll(".sprite i")];
    this.shade = stage.querySelector(".sprite-shade");
    this.load = stage.querySelector(".sprite-load");
    this.glow = stage.querySelector(".sprite-glow");
    this.still = window.matchMedia("(prefers-reduced-motion: reduce)");
    this.drawn = null;
    this.since = this.clock.now;
    this.settled = true;
    this.sit();
    if (document.readyState === "complete") learn(); else window.addEventListener("load", learn, { once: true });
  }

  /** Where it waits. */
  get perch() {
    if (this.place) return this.place();
    const lid = this.at("lid");
    return [lid.x + lid.wide * this.along, lid.y + 1];
  }
  async toPerch(ms = 520, lift = 70) {
    if (this.hidden) { Object.assign(this, { size: this.waits, left: this.along > 0.5, settled: true }); this.sit(); return; }
    const [x, y] = this.perch;
    if (Math.hypot(x - this.x, y - this.y) > 2) await this.fly([x, y], ms, lift, this.waits, this.along > 0.5);
    this.left = this.along > 0.5;
    this.settled = true;
  }
  /** Stays on its perch when the page changes size under it. (--bird: how big it's drawn here, 1 on a computer.) */
  sit() {
    this.zoom = Number(getComputedStyle(this.stage).getPropertyValue("--bird")) || 1;
    this.drawn = null;
    if (this.settled) [this.x, this.y] = this.perch;
  }

  /** Ends the flight it's on, there and then. */
  land() { if (this.flying) Object.assign(this, this.goal, { air: false, wing: null, aloft: null, z: 0, tilt: 0, flying: null }); }

  /** Stops what it's doing: nothing waiting on it goes on. */
  stop() { this.stopped += 1; Object.assign(this, { flying: null, air: false, wing: null, aloft: null, z: 0, tilt: 0, carrying: false, bare: false }); }

  /** Where it is in the window, how big it looks there, and which way it's facing. */
  get seen() {
    const box = this.stage.getBoundingClientRect(), scale = box.width / this.stage.offsetWidth || 1;
    return { x: box.left + this.x * scale, y: box.top + this.y * scale, size: this.size * this.zoom * scale, left: this.left };
  }

  do(move) { if (this.move !== move || move === "done") { this.move = move; this.since = this.clock.now; } }

  /** Waits, unless the scene changes meanwhile (then it never comes back). */
  stay(ms) {
    const run = this.stopped;
    return new Promise((go) => { this.clock.in(ms, () => { if (this.stopped === run) go(); }); });
  }
  /** The same for a movement: shorter with reduced motion. */
  wait(ms) { return this.stay(this.still?.matches ? Math.min(ms, 240) : ms); }

  /** Flies to a place in `ms`, over an arc `lift` high, growing or shrinking to `size`. `left`: how it lands. */
  fly([x, y], ms, lift = 90, size = this.size, left = Math.abs(x - this.x) > 5 ? x < this.x : this.left) {
    const from = [this.x, this.y, this.size], run = this.stopped, began = this.clock.now;
    this.bare = false;
    this.settled = false;
    if (this.still?.matches) { Object.assign(this, { x, y, size, left }); return this.wait(40); }
    // Too far to hop, it goes out of the page and comes back into it.
    const out = ms > 300 ? Math.min(150, 50 + Math.hypot(x - this.x, y - this.y) * 0.25) * this.zoom : 0;
    this.aloft = out ? new Aloft(this.left) : null;
    if (Math.abs(x - this.x) > 5) this.left = x < this.x;
    this.air = true;
    this.goal = { x, y, size, left };
    return new Promise((landed) => {
      let last = began;
      this.flying = (time) => {
        if (this.stopped !== run) return;
        const { x: wasX, y: wasY, z: wasZ } = this;
        const p = Math.min(1, (time - began) / ms), e = p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2;
        this.x = from[0] + (x - from[0]) * e;
        this.y = from[1] + (y - from[1]) * e - Math.sin(Math.PI * p) * lift;
        this.size = from[2] + (size - from[2]) * e;
        this.tilt = (this.left ? -1 : 1) * Math.cos(Math.PI * p) * (ms > 300 ? -12 * Math.min(1, Math.max(0, (0.86 - p) / 0.14)) : -5);
        // Too far to hop: it uses its wings, which go up as it leaves and out as it arrives.
        if (out) this.wing = p * ms < 70 ? WINGS.leap : p > 0.93 ? WINGS.reach : p > 0.8 ? WINGS.flare : Math.floor((p * ms - 70) / 32) % WINGS.beat;
        if (p === 1) {
          if (out) this.landed = time;
          Object.assign(this, this.goal, { z: 0, air: false, wing: null, aloft: null, tilt: 0, flying: null });
          landed();
        } else if (out && time > last) {
          const s = (time - last) / 1000;
          this.z = out * bump(p);
          this.aloft.step(time - last, { x: (this.x - wasX) / s, y: (this.y - wasY) / s, z: (this.z - wasZ) / s, toGo: ms * (1 - p), left });
          last = time;
        }
      };
    });
  }

  /** Gets there in small hops along the ground, the way a small bird goes. */
  async hop([x, y], step = 46, ms = 150) {
    const from = [this.x, this.y], hops = Math.max(1, Math.round(Math.hypot(x - this.x, y - this.y) / step));
    for (let i = 1; i <= hops; i += 1) await this.fly([from[0] + ((x - from[0]) * i) / hops, from[1] + ((y - from[1]) * i) / hops], ms, 11);
  }

  /** Which of its pictures to show now: the sheet and the frame. */
  picture(time) {
    const calm = this.still.matches, shut = calm ? 2 : Math.floor((time - this.landed) / SHUTS);
    const wing = this.wing ?? (shut < 2 ? WINGS.half + shut : null), step = STEPS.indexOf(wing);
    if (step >= 0 ? learnt.step : wing !== null && learnt.fly) return step >= 0 ? ["step", step] : ["fly", wing];
    if (this.loud !== null && !this.air) {
      const step = calm ? 0 : Math.floor(time / 100) % 18, frame = step < 10 ? step : 18 - step, open = learnt.talk ? OPEN[this.loud] : 0;
      return open ? ["talk", (open - 1) * 10 + frame] : ["idle", frame];
    }
    const wanted = this.air ? "done" : this.move, sheet = learnt[wanted] ? wanted : "idle", [frames, rate, round] = MOVES[sheet];
    const passed = Math.floor(((time - this.since) * rate) / 1000);
    return [sheet, calm ? (sheet === "done" ? frames - 1 : 0) : this.air && sheet === "done" ? IN_THE_AIR : round ? passed % frames : Math.min(passed, frames - 1)];
  }

  draw() {
    if (!this.el) return;
    const time = this.clock.now;
    this.flying?.(time);
    const round = solid.ready && !this.hidden && this.aloft, as = this.hidden ? "hidden" : round ? "round" : "flat";
    if (as !== this.as) {
      this.as = as;
      this.drawn = null;
      for (const [el, seen] of [[this.el, !round], [this.shade, !round], [this.load, true]]) el.style.visibility = seen && !this.hidden ? "" : "hidden";
      if (!round) solid.away(this.stage);
    }
    if (this.hidden) return;
    if (round) {
      if (time !== this.drawn) this.drawRound(round);
      this.drawn = time;
      return;
    }
    const [sheet, frame] = this.picture(time), size = this.size * this.zoom, winged = sheet === "fly" || sheet === "step", wide = winged ? WINGED : WIDE;
    // It puts its whole body into talking.
    this.bob += ((this.loud === null || this.air || this.still.matches ? 0 : this.loud / 9) - this.bob) * 0.34;
    // In the air it tilts about its middle, on the ground about its feet.
    const lean = winged ? (this.tilt * Math.PI) / 180 : 0, x = this.x - MIDDLE * size * Math.sin(lean), y = this.y - MIDDLE * size * (1 - Math.cos(lean));
    const at = `translate(${(x - FEET[0]).toFixed(1)}px, ${(y - FEET[1]).toFixed(1)}px) rotate(${this.tilt.toFixed(1)}deg) scale(${((this.turned ?? (this.left ? -1 : 1)) * size * (1 - 0.02 * this.bob)).toFixed(4)}, ${(size * (1 + 0.045 * this.bob)).toFixed(4)})`;
    const now = `${sheet} ${frame} ${at} ${this.bare} ${this.carrying}`;
    if (now === this.drawn) return;
    this.drawn = now;
    for (const el of this.sheets) {
      el.style.opacity = el.dataset.move === sheet ? 1 : 0;
      if (el.dataset.move === sheet) el.style.backgroundPosition = `${-(frame % 10) * wide}px ${-Math.floor(frame / 10) * TALL}px`;
    }
    this.el.style.transform = at;
    this.shade.style.opacity = this.air || this.bare ? 0 : 1;
    this.shade.style.transform = `translate(${this.x}px, ${this.y}px) scale(${size / AT_PERCH})`;
    if (this.glow) this.glow.style.transform = `translate(${this.x}px, ${this.y}px) scale(${this.size / this.waits})`;
    this.load.style.opacity = this.carrying ? 1 : 0;
    if (this.carrying) this.load.style.transform = `translate(${this.x + (this.left ? -66 : 22) * this.zoom}px, ${this.y - 48 * this.zoom}px) rotate(${this.tilt * 0.6}deg)`;
  }

  /** In the air, in the round. What it carries hangs from its beak. */
  drawRound({ hold, side }) {
    const { x, y, z, size, zoom, room = zoom } = this, beak = solid.show(this.stage, hold, { x, y, z, size: size * zoom, room, side });
    if (this.glow) this.glow.style.transform = `translate(${x}px, ${y}px) scale(${size / this.waits})`;
    this.load.style.opacity = this.carrying ? 1 : 0;
    if (this.carrying) this.load.style.transform = `translate(${x + beak.x + (44 * side - 22) * zoom}px, ${y + beak.y - 48 * zoom}px) scale(${beak.near}) rotate(${hold.roll * 0.3}deg)`;
  }

  /** Where something on the stage is, by its data-at, in the stage's pixels. */
  at(name) {
    const el = this.stage.querySelector(`[data-at="${name}"]`);
    if (!el) return null;
    let x = 0, y = 0;
    for (let e = el; e && e !== this.stage; e = e.offsetParent) {
      x += e.offsetLeft + (e === el ? 0 : e.clientLeft);
      y += e.offsetTop + (e === el ? 0 : e.clientTop);
    }
    return { x, y, wide: el.offsetWidth, tall: el.offsetHeight };
  }

  /** The same for something elsewhere on the page. */
  beyond(el) {
    const stage = this.stage.getBoundingClientRect(), box = el.getBoundingClientRect(), scale = stage.width / this.stage.offsetWidth;
    return { x: (box.left - stage.left) / scale, y: (box.top - stage.top) / scale, wide: box.width / scale, tall: box.height / scale };
  }
}
