import { Aloft } from "./aloft";
import { Clock } from "./clock";
import { show } from "./show";
import { solid } from "./solid";
import { bump, Starling, WINGS } from "./starling";

// There's one starling on the page, and it comes along with its visitor. Every part has a bird to play with, but only the
// one where it is shows; from each to the next it flies, here. On the way it may sit on a key, on torn paper, on a line or
// on big letters, never in front of any words. When the page goes by too fast for that it flies along, from side to side,
// and lands when things slow down.
//
// It sets off from where it's seen in the window, so no scrolling carries it out of sight, and comes down in the page, so
// it lands exactly where it means to. `x` and `y` are where it is in the window while it's in the air, and `z` how far out
// of the page.

const UNDER_THE_BAR = 112, AT_THE_FOOT = 14;   // how near the window's top and bottom its feet may be while the page moves
const THE_BAR = 66, TALL = 228;                // how far down the bar covers what's under it, and how tall it stands at size 1
const FAST = 1300;                             // px a second: too fast to land
const READY = 130;                             // it crouches before it leaves, in ms
const LEAVES = 130;                            // it's off this long before a place goes out of sight, in ms
const STAY = 460;                              // and only comes down where that's at least this far away, to stay a moment
const TALL_LETTERS = 0.228;                    // where the top of an h is in Host Grotesk, down the line's box
const RESTED = 500;                            // once the page has stood still this long, it goes back to the part's own perch

const between = (a, b, t) => a + (b - a) * t;
const limit = (v, least, most) => Math.max(least, Math.min(most, v));
const smooth = (t) => t * t * (3 - 2 * t);
/** How long a flight takes, in ms. */
const flight = (from, to) => limit(430 + Math.hypot(to.x - from.x, to.y - from.y) * 0.62, 480, 1150);

/** A place to be: where a part has its bird. */
class Own {
  constructor(part) { Object.assign(this, { part, section: part.el }); }
  where() { return this.part.bird.seen; }
}
/** On an edge, `along` of the way. Torn paper goes up and down, so there it's how far down the edge is just there. */
class Edge {
  constructor(el, along, zoom) {
    const torn = el.matches("svg") && el.lastElementChild.getAttribute("d").match(/[\d.]+ [\d.]+/g).map((point) => point.split(" ").map(Number));
    Object.assign(this, { el, along, zoom, section: el.closest("section, footer"), down: torn ? torn.find(([x], i) => i && x >= along * 1440)[1] : 1 });
  }
  /** Below a question that's open there's an answer to read. */
  get taken() { return Boolean(this.el.previousElementSibling?.open); }
  where() {
    const box = this.el.getBoundingClientRect();
    return { x: box.left + box.width * this.along, y: box.top + this.down, size: 0.44 * this.zoom(), left: this.along > 0.5 };
  }
}
/** On top of some letters in a headline, tall ones. */
class Letters {
  constructor(el, letters, zoom) {
    const range = document.createRange(), texts = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (texts.nextNode()) {
      const text = texts.currentNode, at = text.data.lastIndexOf(letters);
      if (at >= 0) { range.setStart(text, at); range.setEnd(text, at + letters.length); }
    }
    Object.assign(this, { range, zoom, section: el.closest("section, footer") });
  }
  where() {
    const box = this.range.getBoundingClientRect();
    return { x: box.left + box.width / 2, y: box.top + box.height * TALL_LETTERS, size: 0.44 * this.zoom(), left: true };
  }
}

class Along {
  /** `layer`: what it's drawn in. `spots`: where else it can sit, [element, how far along or on which letters]. */
  start(layer, spots) {
    this.clock = new Clock();
    const bird = new Starling({ perch: () => [bird.x, bird.y] }, this.clock);
    Object.assign(this, { layer, bird, trip: null, lent: false, last: 0, passed: [], pace: 0, lately: 0, rested: 0, stood: 0, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, turn: 1, beat: 0, aloft: 0, looks: 0 });
    bird.attach(layer);
    this.own = new Map([...show.parts].map((part) => [part, new Own(part)]));
    this.zoom = () => [...show.parts][0]?.bird.zoom ?? 1;
    this.places = [...this.own.values(), ...spots.map(([el, at]) => new (typeof at === "string" ? Letters : Edge)(el, at, this.zoom))];
    for (const part of show.parts) part.bird.hidden = true;
    this.place = this.best(this.inFront()) ?? this.places[0];
    this.settle(this.place.where());
    show.company = this;
    this.frame = requestAnimationFrame(this.tick);
    return () => {
      cancelAnimationFrame(this.frame);
      show.company = null;
      for (const part of show.parts) part.bird.hidden = false;
      bird.hidden = true;
      bird.draw();
    };
  }

  tick = (time) => {
    this.frame = requestAnimationFrame(this.tick);
    const ms = limit(time - this.last, 1, 50), { passed } = this, moved = window.scrollY !== passed.at(-1)?.y;
    this.last = time;
    // How fast the page goes by, over the last tenth of a second, and whether that's less than it was.
    passed.push({ time, y: window.scrollY });
    while (passed.length > 2 && time - passed[0].time > 110) passed.shift();
    this.pace = passed.length > 1 ? ((window.scrollY - passed[0].y) / Math.max(16, time - passed[0].time)) * 1000 : 0;
    this.lately = between(this.lately, Math.abs(this.pace), 1 - Math.exp(-ms / 160));
    this.rested = this.pace ? 0 : this.rested + ms;   // since the page last moved
    this.stood += ms;                                 // since the starling did
    this.clock.tick(time);
    if (this.lent) return;
    this.looks += 1;
    if (moved || this.trip || !this.place || this.place.taken || this.looks % 8 === 0) this.choose();
    if (this.trip) this.fly(ms); else if (!this.place) this.follow(ms); else if (!this.place.part) this.keepTo();
    this.bird.draw();
  };

  /** Whether it has got to a part. */
  at(part) { return !this.trip && this.place?.part === part; }

  /** The section that fills most of the window, if one fills half of it. */
  inFront() {
    let most = window.innerHeight * 0.5, best = null;
    for (const section of new Set(this.places.map((p) => p.section))) {
      const { top, bottom } = section.getBoundingClientRect(), seen = Math.min(bottom, window.innerHeight) - Math.max(top, 0);
      if (seen > most) { most = seen; best = section; }
    }
    return best;
  }

  /** Where a place will be in the window in that many ms, if the page goes on like this. A scroll that's running out goes
   * on for about a third of a second's worth, whatever the time. */
  soon({ y }, ms) { return y - (this.pace * (Math.abs(this.pace) < this.lately * 0.92 ? Math.min(340, ms) : ms)) / 1000; }

  /** Whether a place is in sight, and still will be in that many ms. Once the page stands still, all of it must be: its
   * head clear of the bar at the top. */
  fits(at, ms) {
    const still = this.rested > RESTED, least = still ? THE_BAR + at.size * TALL : UNDER_THE_BAR, most = window.innerHeight - (still ? 0 : AT_THE_FOOT), soon = this.soon(at, ms);
    return soon > least && soon < most && at.y > least - 40 && at.y < most + 60;
  }

  /** The best place in sight: in the section that's in front, a part's own perch rather than an edge, and one where it can
   * stay for a bit once it's there. */
  best(front) {
    const here = this.place && !this.trip ? this.place.where() : this;
    let best = null, least = Infinity;
    for (const place of this.places) {
      const at = place.where(), ms = flight(here, at) + STAY;
      if (place.taken || !this.fits(at, ms)) continue;
      const cost = Math.abs(this.soon(at, ms) - window.innerHeight * 0.5) + (place.section === front ? 0 : 260) + (place.part ? 0 : 200);
      if (cost < least) { least = cost; best = place; }
    }
    return best;
  }

  nearest() {
    const far = (place) => (place.taken ? Infinity : Math.abs(place.where().y - window.innerHeight * 0.5));
    return this.places.reduce((a, b) => (far(b) < far(a) ? b : a));
  }

  /** Where to be now. */
  choose() {
    // A part that's playing has it for as long as it's in sight, and the one that's about to play gets it.
    if (show.now && show.fills(show.now) > 0.4) return this.go(this.own.get(show.now));
    const { place, trip } = this, next = show.on && show.front && !show.front.state.over ? this.own.get(show.front) : null;
    if (next && this.fits(next.where(), STAY)) return this.go(next);

    // On its way, it thinks again when it couldn't stay there any more: the page has sped up.
    const at = place?.where(), left = trip && (trip.start ? trip.wait + trip.long - trip.t : flight(this, at)), stays = place && !place.taken && this.fits(at, trip ? left + STAY * 0.7 : LEAVES);
    if (Math.abs(this.pace) > FAST) return stays ? undefined : this.letGo();
    const front = this.inFront(), best = this.best(front);
    const mayMove = this.rested > (trip ? 90 : RESTED) && best?.part && best.section === front;   // from an edge to the perch
    if (stays && !trip && this.stood < STAY) return undefined;
    if (stays && place.section === front && (place.part || !mayMove)) return undefined;
    if (stays && best?.section !== front) return undefined;
    if (best) return this.go(best);
    if (stays) return undefined;
    // With nowhere in sight to sit, it doesn't hang about in front of what there is to read: it's off to the nearest place.
    return this.rested > RESTED ? this.go(this.nearest()) : this.letGo();
  }

  /** Takes it from where it is. Comes back with where that is in the window, and how fast it was going. */
  leave() {
    const { bird, place, trip } = this;
    if (!place || trip?.start) return { x: this.x, y: this.y, size: bird.size, vx: this.vx, vy: this.vy, moving: true };
    if (place.part && !trip) {
      const own = place.part.bird;
      Object.assign(bird, own.seen, { hidden: false });
      own.hidden = true;
      own.draw();
      if (show.now !== place.part) own.toPerch();   // that's where it'll be when it comes back
      [this.x, this.y] = [bird.x, bird.y];
    } else [this.x, this.y] = [bird.x - window.scrollX, bird.y - window.scrollY];
    Object.assign(this, { turn: bird.left ? -1 : 1, airborne: 0, beat: 0, z: 0, vz: 0 });
    return { x: this.x, y: this.y, size: bird.size, moving: false };
  }

  /** Sets off for a place, from wherever it is. */
  go(place) {
    if (place === this.place) return;
    const from = this.leave();
    this.place = place;
    this.trip = { from, t: 0, wait: from.moving ? 0 : READY * limit(1 - Math.abs(this.pace) / 700, 0, 1), foot: { x: from.x + window.scrollX, y: from.y + window.scrollY } };
    this.bird.air = true;
  }

  /** Flies along: nowhere to land, or no time. */
  letGo() {
    if (!this.place) return;
    const from = this.leave();
    Object.assign(this, { place: null, trip: null, vx: from.vx ?? 0, vy: from.moving ? from.vy : -260 * limit(1 - Math.abs(this.pace) / 900, 0, 1) });
    this.bird.air = true;
    this.bird.aloft ??= new Aloft(this.bird.left);
  }

  /** Lends it out, for the reminder. Says where in the window it was. */
  lend() {
    const { x, y, size } = this.leave();
    Object.assign(this, { lent: true, place: null, trip: null });
    Object.assign(this.bird, { hidden: true, air: false, wing: null, aloft: null });
    this.bird.draw();
    return { x, y, size, left: this.bird.left };
  }
  /** And gets it back from there. */
  back({ x, y, size, left }) {
    Object.assign(this, { lent: false, x, y, z: 0, vx: left ? -120 : 120, vy: -300, vz: 300, turn: left ? -1 : 1, airborne: 0, beat: 0 });
    Object.assign(this.bird, { hidden: false, air: true, aloft: new Aloft(left), size, left });
  }

  /** Stays where it sits when the page changes under it: a question opens further up, the window gets another size. */
  keepTo() { Object.assign(this, this.place.where()); this.put(false); }

  /** Draws it where it is, in the window or in the page. */
  put(inWindow) {
    this.layer.classList.toggle("in-window", inWindow);
    this.layer.classList.toggle("above", Boolean(this.bird.aloft));
    this.bird.room = this.zoom();
    Object.assign(this.bird, { x: this.x + (inWindow ? 0 : window.scrollX), y: this.y + (inWindow ? 0 : window.scrollY), z: this.z });
  }

  /** Its way through the air to where it's going, which may move meanwhile. */
  fly(ms) {
    const { bird, trip, place } = this, to = place.where();
    trip.t += ms;
    if (trip.t < trip.wait) {
      // Getting ready, on the spot. In the round it turns once it's in the air.
      if (Math.abs(to.x - this.x) > 30 && !solid.ready) bird.left = to.x < this.x;
      bird.wing = trip.t < trip.wait / 2 ? WINGS.crouch : WINGS.open;
      [this.x, this.y] = [trip.foot.x - window.scrollX, trip.foot.y - window.scrollY];
      this.turned(ms);
      this.put(false);
      return;
    }
    if (!trip.start) {
      const wide = limit(window.innerWidth / 1440, 0.55, 1.1), from = { ...trip.from, x: this.x, y: this.y }, dx = to.x - from.x, dy = to.y - from.y;
      const long = flight(from, to), s = long / 1000;
      // It leaves upwards, swings out when it only has to go up or down, and comes in from above.
      const swing = (from.x > window.innerWidth / 2 ? -1 : 1) * (Math.abs(dx) < 180 ? 420 : 90) * wide;
      const start = from.moving ? [from.vx, from.vy] : [(dx / s) * 0.45 + swing, -430 * wide * limit(1 - Math.abs(this.pace) / 1000, 0, 1)];
      Object.assign(trip, { from, start, long, end: [(dx / s) * 0.22, 120 + Math.max(0, dy / s) * 0.12], t: trip.wait });
      // And out of the page, the further the longer its way, and back into it.
      Object.assign(trip, { z: [this.z, this.vz], out: Math.max(0, limit(70 + Math.hypot(dx, dy) * 0.32, 100, 250) * this.zoom() - this.z * 0.8) });
      bird.aloft ??= new Aloft(bird.left);
    }
    const u = Math.min(1, (trip.t - trip.wait) / trip.long), s = trip.long / 1000, { from, start, end } = trip, was = [this.x, this.y, this.z];
    const way = (a, v, b, w) => (2 * u ** 3 - 3 * u * u + 1) * a + (u ** 3 - 2 * u * u + u) * v * s + (3 * u * u - 2 * u ** 3) * b + (u ** 3 - u * u) * w * s;
    [this.x, this.y] = [way(from.x, start[0], to.x, end[0]), way(from.y, start[1], to.y, end[1])];
    this.z = Math.max(0, way(trip.z[0], trip.z[1], 0, 0) + trip.out * bump(u));
    if (u > 0) [this.vx, this.vy, this.vz] = [this.x, this.y, this.z].map((v, i) => ((v - was[i]) / ms) * 1000);
    bird.size = between(from.size, to.size, smooth(u)) * (solid.ready ? 1 : 1 + 0.24 * Math.sin(Math.PI * u));
    const left = trip.long * (1 - u);
    bird.aloft.step(ms, { x: this.vx, y: this.vy + this.pace, z: this.vz, toGo: left, left: to.left });
    if (!solid.ready) this.hold(this.vx, this.vy + this.pace, ms, left);
    if (left < 150) bird.left = to.left;
    this.turned(ms);
    if (u === 1) this.settle(to); else this.put(u < 0.5);
  }

  /** Flies along in the window, round and round as the page goes by: across it near you, and back further off. */
  follow(ms) {
    const { bird, pace } = this, s = ms / 1000, { innerWidth: wide, innerHeight: tall } = window, round = window.scrollY / 420;
    const to = { x: wide * (0.5 + 0.28 * Math.sin(round)), y: tall * (0.47 + limit(pace / 12000, -0.13, 0.13)), z: (115 + 110 * Math.cos(round)) * this.zoom() };
    for (const [at, speed] of [["x", "vx"], ["y", "vy"], ["z", "vz"]]) {
      this[speed] += (26 * (to[at] - this[at]) - 8.4 * this[speed]) * s;
      this[at] += this[speed] * s;
    }
    bird.size += ((solid.ready ? 0.44 : 0.5) * this.zoom() - bird.size) * Math.min(1, ms / 220);
    bird.aloft.step(ms, { x: this.vx, y: this.vy + pace, z: this.vz });
    if (!solid.ready) this.hold(this.vx, this.vy + pace, ms, Infinity);
    this.turned(ms);
    this.put(true);
  }

  /** Where it can't be in the round (aloft.js), its picture, by how it moves over the page: beating its wings to go up and
   * along, and coasting on the way down. `left`: ms to go. */
  hold(vx, vy, ms, left) {
    const { bird } = this;
    this.airborne += ms;
    if (Math.abs(vx) > 60) bird.left = vx < 0;
    const coasts = vy > 320 && this.airborne % 820 > 330;
    if (left < 60) bird.wing = WINGS.reach;
    else if (left < 165) bird.wing = WINGS.flare;
    else if (this.airborne < 80) bird.wing = WINGS.leap;
    else if (coasts) { bird.wing = vy > 950 ? WINGS.dive : this.airborne % 300 < 150 ? WINGS.glide : WINGS.droop; this.beat = 6; }
    else { this.beat += ms * (vy < -150 ? 0.038 : 0.031); bird.wing = Math.floor(this.beat) % WINGS.beat; }
    const slope = (Math.atan2(vy, Math.max(240, Math.abs(vx))) * 180) / Math.PI;
    const tilt = left < 165 ? 0 : limit(slope * 0.42, -24, bird.wing === WINGS.dive ? 14 : 28) * (bird.left ? -1 : 1);
    bird.tilt += (tilt - bird.tilt) * Math.min(1, ms / 90);
  }

  /** Turns round in the air, and not all at once. */
  turned(ms) {
    this.turn += ((this.bird.left ? -1 : 1) - this.turn) * Math.min(1, ms / 60);
    this.bird.turned = Math.sign(this.turn || 1) * Math.max(0.5, Math.abs(this.turn));
  }

  /** It's there. On a part's perch the part's own bird takes over. */
  settle(to) {
    const { bird, place, clock } = this, own = place.part?.bird, now = this.last > 0;
    Object.assign(this, { trip: null, stood: 0, x: to.x, y: to.y, z: 0, vz: 0 });
    this.put(false);
    Object.assign(bird, { size: to.size, left: to.left, air: false, aloft: null, tilt: 0, wing: null, turned: null, landed: now ? clock.now : -1e6, hidden: Boolean(own) });
    bird.do("idle");
    if (!own) return;
    own.hidden = false;
    if (!own.air && now) { own.landed = own.clock.now; place.part.bump?.(6); }
    own.draw();
  }
}

export const along = new Along();
