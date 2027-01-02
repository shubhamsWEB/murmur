import { FACES } from "./solid";

// How the starling holds itself in the air, in the round. How it moves, over the page and out of it, says which way it
// heads, how far it leans into a turn, and when it beats its wings, glides, or spreads them to land.

const TAU = Math.PI * 2, DEGREES = 180 / Math.PI;
const LANDS = 290;     // it turns to the way it will stand, in the last so many ms
const limit = (v, least = 0, most = 1) => Math.max(least, Math.min(most, v));
const smooth = (t) => { const x = limit(t); return x * x * (3 - 2 * x); };
const half = (degrees) => ((((degrees + 180) % 360) + 360) % 360) - 180;
const blend = (a, b, t) => (t <= 0 ? a : a.map((v, i) => v + (b[i] - v) * Math.min(1, t)));

/** Ways of holding itself: lean, rise, head, tail, tuft, legs, then its wings' root, tip, twist, fold and sweep. */
const GLIDE = [18, 0.03, 12, 2, 18, 1, 9, -8, 13, 0.04, 10], DIVE = [33, 0, 22, 6, 30, 1, 8, -6, 15, 0.1, 34];
const LEAP = [8, 0.06, 5, -14, 8, 0.25, 66, 52, 10, 0.06, 14], FLARE = [-12, 0.05, -8, -18, -6, -0.32, 62, 74, 24, 0, 2], REACH = [-5, 0.02, -4, -12, -4, -0.14, 26, 44, 16, 0.1, 8];

/** A moment of the beat, from 0 to 1: its wings high at 0, down by 0.42, and back up a little folded. */
function beat(u) {
  const turn = (x) => { const t = ((x % 1) + 1) % 1; return t < 0.42 ? (0.5 * t) / 0.42 : 0.5 + (0.5 * (t - 0.42)) / 0.58; }, high = (x) => 20 + 50 * Math.cos(TAU * turn(x));
  const root = high(u), down = Math.sin(TAU * turn(u)), up = Math.max(0, -down), lean = 20 - 3 * down;
  return [lean, 0.02 + 0.055 * Math.sin(TAU * (u - 0.16)), lean * 0.66, 7 * down - 4, 16 + 6 * Math.sin(TAU * (u - 0.3)), 1, root, root + (high(u - 0.11) - root) * 1.25, -20 * down, 0.26 * up ** 1.4, 12 + 22 * up];
}

export class Aloft {
  /** Takes off, from the way it stands. */
  constructor(left) { Object.assign(this, { yaw: left ? -FACES : FACES, side: left ? -1 : 1, rate: 0, pitch: 0, roll: 0, time: 0, moment: 0, power: 1, dive: 0, toGo: Infinity }); }

  /** Goes on for `ms`. `x`, `y`, `z`: how fast it moves right, down and out of the page, in px a second. `toGo`: how long
   * until it lands, in ms, and `left`: facing that way. */
  step(ms, { x, y, z, toGo = Infinity, left }) {
    const s = ms / 1000, level = Math.hypot(x, z), ease = (over) => 1 - Math.exp(-ms / over), was = this.yaw, down = limit(1 - toGo / LANDS);
    this.time += ms;
    this.toGo = toGo;
    if (toGo < LANDS) {
      this.yaw += half((left ? -FACES : FACES) - this.yaw) * limit((1.7 * ms) / Math.max(1, toGo));
      this.rate = limit((this.yaw - was) / s, -900, 900);
    } else {
      let off = level > 70 ? half(Math.atan2(x, z) * DEGREES - this.yaw) : 0;
      if (Math.abs(off) > 150 && off * this.yaw > 0) off -= 360 * Math.sign(off);   // rather with its face to you than its back
      this.rate += (off * 150 - this.rate * 22) * s;
      this.yaw = half(this.yaw + this.rate * s);
    }
    this.pitch += (limit(Math.atan2(-y, Math.max(level, 260)) * DEGREES * 0.6, -16, 32) * (1 - down) - this.pitch) * ease(110);
    this.roll += (limit(this.rate * -0.11, -44, 44) * (1 - down) - this.roll) * ease(80);
    this.side += ((this.yaw > 0 ? 1 : -1) - this.side) * Math.max(ease(120), down);
    const coasts = y > 320 && this.time % 820 > 330;
    this.power += ((coasts ? 0 : 1) - this.power) * ease(80);
    this.dive += ((coasts && y > 950 ? 1 : 0) - this.dive) * ease(100);
    this.moment += s * (y < -150 ? 4.1 : 3.4) * (this.power > 0.05 ? 1 : 0);
  }

  /** Everything Solid.draw asks. */
  get hold() {
    const { yaw, pitch, roll, time, toGo, power, dive } = this;
    let way = blend(blend(GLIDE, beat(this.moment), power), DIVE, dive);
    way = blend(way, LEAP, 1 - smooth(time / 170));
    way = blend(blend(way, FLARE, smooth((230 - toGo) / 120)), REACH, smooth((75 - toGo) / 65));
    const [lean, rise, head, tail, tuft, legs, root, tip, twist, fold, sweep] = way, wing = (more) => ({ root: root + more, tip: tip + more * 1.3, twist, fold, sweep });
    // Going by, it looks at you. In a turn the outer wing reaches up.
    return { yaw, pitch, roll, lean, rise, head, tail, tuft, legs, look: -Math.sign(yaw) * limit((Math.abs(yaw) - FACES) * 0.5, 0, 30), right: wing(roll * -0.22), left: wing(roll * 0.22) };
  }
}
