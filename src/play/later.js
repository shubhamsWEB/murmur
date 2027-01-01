import { Player } from "./player";
import { show } from "./show";

// A reminder, played: time is a wire, now at the left and later to the right. The starling pegs the note where it belongs,
// and twenty seconds on it brings it to the visitor, wherever they've got to (home/Reminder.jsx).

const SAG = 150, SOON = 20000;
/** How far the wire hangs at a place along it (0 to 1), in pixels. */
export const hang = (along) => { const t = (along * 1440 + 10) / 1460; return SAG * t * (1 - t); };
/** Where things are along the wire. */
export const places = { now: 0.24, due: 0.66 };

/** `pinned`: the note's on the wire. `taken`: the bird has it again. `away`: and has gone off with it. */
export const laterStart = { pinned: false, taken: false, away: false };

export class LaterPlay extends Player {
  constructor(draw) {
    super(laterStart, draw, { waits: 0.5, along: 0.1, perch: () => this.on(places.now) });
    this.bumped = -9999;
    this.began = 0;
  }

  attach(stage, el) {
    this.wire = stage.querySelector(".wire");
    this.layer = stage.querySelector(".on-wire");
    this.fuse = stage.querySelector(".burnt");
    this.spark = stage.querySelector(".spark");
    this.stage = stage;
    super.attach(stage, el);
  }

  /** A place on the wire, in the stage's pixels. */
  on(along) { return [this.wire.offsetWidth * along, this.wire.offsetTop + hang(along)]; }

  get opens() { return "later-you"; }
  fresh() { show.forget(); this.began = 0; this.burn(places.now); return laterStart; }

  /** The wire gives a little when something lands on it. */
  bump(by) { this.bumped = performance.now(); this.by = by; }
  each(time) {
    const since = time - this.bumped;
    const give = since < 1400 && !this.bird.still.matches ? this.by * Math.exp(-since / 300) * Math.sin(since / 62) : 0;
    const now = `translateY(${give.toFixed(2)}px)`;
    if (this.given !== now) { this.given = now; this.wire.style.transform = now; }
    const sway = this.bird.air ? "none" : now;
    if (this.swayed !== sway) { this.swayed = sway; this.layer.style.transform = sway; }
    if (!this.began) return;
    this.burn(places.now + (places.due - 0.01 - places.now) * Math.min(1, (time - this.began) / SOON));
  }
  /** The stretch of wire that's used up: from now to here. */
  burn(along) {
    this.fuse.style.clipPath = `inset(-9px ${((1 - along) * 100).toFixed(2)}% -99px ${places.now * 100}%)`;
    Object.assign(this.spark.style, { left: `${along * 100}%`, top: `${hang(along)}px` });
  }

  /** It nods, pegs the note where it belongs, and that's all you have to do. */
  async play() {
    const { bird } = this;
    await this.stay(250);
    await this.say("later-you");
    this.status("Pegging it up");
    bird.do("done");
    await this.wait(700);
    bird.carrying = true;
    await bird.fly(this.on(places.due), 860, 84);
    bird.carrying = false;
    this.draw({ pinned: true });
    this.bump(9);
    await this.wait(520);
    await bird.toPerch(760, 70);
    this.bump(5);
    this.status("Kept");
    await this.say("later");
    bird.do("idle");
    this.began = performance.now();
    show.remind(SOON, this);
    await this.stay(300);
  }

  /** It's time. If anyone's watching the wire, the bird takes the note down and sets off from there. */
  async take() {
    const { bird } = this;
    this.began = 0;
    if (!this.watched) { this.draw({ taken: true, away: true }); return null; }
    await bird.fly(this.on(places.due), 620, 60);
    bird.carrying = true;
    this.draw({ taken: true });
    this.bump(8);
    await this.wait(200);
    this.draw({ away: true });
    return this.seenFrom(bird.x, bird.y);
  }
  /** A place on the stage, as seen in the window. */
  seenFrom(x, y) { const { left, top } = this.stage.getBoundingClientRect(); return { x: left + x, y: top + y, size: this.bird.size }; }
  /** Where it goes home to, if the wire is in sight. */
  home() { return this.watched ? this.seenFrom(...this.bird.perch) : null; }
  back() {
    const { bird } = this;
    Object.assign(bird, { carrying: false, settled: true, left: false });
    bird.sit();
    bird.do("idle");
    this.burn(places.now);
    this.draw({ ...laterStart, over: true });
    this.bump(5);
  }
}
