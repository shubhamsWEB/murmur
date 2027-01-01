import { sitePath } from "../Parts";
import { Clock } from "./clock";

// The starling on the stage. It does the work where you can see it: flies, hops along an edge, carries a file, looks up
// while it thinks, and talks. Its four moves are the app's own, packed ten frames to a row; for talking, the first ten
// frames of its waiting are there again with the beak open a little, more and wide. Places are in the stage's own pixels,
// whatever size the stage is drawn at, and `x`, `y` is where its feet are.

const WIDE = 228, TALL = 300, FEET = [107, 292];
/** Each move's frames, how many a second, and whether it goes round. */
const MOVES = { idle: [40, 10, true], listen: [20, 10, true], think: [30, 10, true], done: [27, 15, false] };
const IN_THE_AIR = 5;   // the frame of its hop with both feet off the ground
const OPEN = [0, 0, 1, 1, 2, 2, 2, 3, 3, 3];   // how far its beak opens, by how loud it is
const AT_PERCH = 0.42;

// Waiting comes with the page, the other moves once the rest of it has loaded (stage.css draws each when <html>
// has its class). Until then the bird does everything the way it waits.
const learnt = { idle: true };
let learning = false;
function learn() {
  if (learning) return;
  learning = true;
  for (const move of ["talk", "listen", "done", "think"]) {
    const sheet = new Image();
    sheet.src = sitePath(`art/starling/bird-${move}.webp`);
    sheet.decode().then(() => { learnt[move] = true; document.documentElement.classList.add(`bird-${move}`); }, () => {});
  }
}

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
    const [x, y] = this.perch;
    if (Math.hypot(x - this.x, y - this.y) > 2) await this.fly([x, y], ms, lift, this.waits);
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
  land() { if (this.flying) Object.assign(this, this.goal, { air: false, tilt: 0, flying: null }); }

  /** Stops what it's doing: nothing waiting on it goes on. */
  stop() { this.stopped += 1; Object.assign(this, { flying: null, air: false, tilt: 0, carrying: false, bare: false }); }

  do(move) { if (this.move !== move || move === "done") { this.move = move; this.since = this.clock.now; } }

  /** Waits, unless the scene changes meanwhile (then it never comes back). */
  stay(ms) {
    const run = this.stopped;
    return new Promise((go) => { this.clock.in(ms, () => { if (this.stopped === run) go(); }); });
  }
  /** The same for a movement: shorter with reduced motion. */
  wait(ms) { return this.stay(this.still?.matches ? Math.min(ms, 240) : ms); }

  /** Flies to a place in `ms`, over an arc `lift` high, growing or shrinking to `size`. */
  fly([x, y], ms, lift = 90, size = this.size) {
    const from = [this.x, this.y, this.size], run = this.stopped, began = this.clock.now;
    this.bare = false;
    this.settled = false;
    if (Math.abs(x - this.x) > 5) this.left = x < this.x;
    if (this.still?.matches) { Object.assign(this, { x, y, size }); return this.wait(40); }
    this.air = true;
    this.goal = { x, y, size };
    return new Promise((landed) => {
      this.flying = (time) => {
        if (this.stopped !== run) return;
        const p = Math.min(1, (time - began) / ms), e = p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2;
        this.x = from[0] + (x - from[0]) * e;
        this.y = from[1] + (y - from[1]) * e - Math.sin(Math.PI * p) * lift;
        this.size = from[2] + (size - from[2]) * e;
        this.tilt = (this.left ? -1 : 1) * Math.cos(Math.PI * p) * (ms > 300 ? -12 : -5);
        if (p < 1) return;
        Object.assign(this, { x, y, size, air: false, tilt: 0, flying: null });
        landed();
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
    const calm = this.still.matches;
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
    const [sheet, frame] = this.picture(time), size = this.size * this.zoom;
    // It puts its whole body into talking.
    this.bob += ((this.loud === null || this.air || this.still.matches ? 0 : this.loud / 9) - this.bob) * 0.34;
    const at = `translate(${(this.x - FEET[0]).toFixed(1)}px, ${(this.y - FEET[1]).toFixed(1)}px) rotate(${this.tilt.toFixed(1)}deg) scale(${((this.left ? -1 : 1) * size * (1 - 0.02 * this.bob)).toFixed(4)}, ${(size * (1 + 0.045 * this.bob)).toFixed(4)})`;
    const now = `${sheet} ${frame} ${at} ${this.bare} ${this.carrying}`;
    if (now === this.drawn) return;
    this.drawn = now;
    for (const el of this.sheets) {
      el.style.opacity = el.dataset.move === sheet ? 1 : 0;
      if (el.dataset.move === sheet) el.style.backgroundPosition = `${-(frame % 10) * WIDE}px ${-Math.floor(frame / 10) * TALL}px`;
    }
    this.el.style.transform = at;
    this.shade.style.opacity = this.air || this.bare ? 0 : 1;
    this.shade.style.transform = `translate(${this.x}px, ${this.y}px) scale(${size / AT_PERCH})`;
    if (this.glow) this.glow.style.transform = `translate(${this.x}px, ${this.y}px) scale(${this.size / this.waits})`;
    this.load.style.opacity = this.carrying ? 1 : 0;
    if (this.carrying) this.load.style.transform = `translate(${this.x + (this.left ? -66 : 22) * this.zoom}px, ${this.y - 48 * this.zoom}px) rotate(${this.tilt * 0.6}deg)`;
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
