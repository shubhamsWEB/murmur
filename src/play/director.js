import { Player } from "./player";

// Runs the first screen: the visitor's side asks Murmur what it can do, and it shows all six things, one after another
// (plays.js), with nothing to press in between.

/** One of them, before it happens. `paid`: it has, and the headline gets its word. */
export const atRest = (moments, at = 0) => ({ at, paid: false, now: { ...moments[at].start } });

export class Director extends Player {
  constructor(moments, draw) {
    super(atRest(moments), draw);
    this.moments = moments;
    this.met = false;   // it has said hello
  }

  /** Where it stopped, or from the start once it has shown everything. */
  fresh(again) {
    if (again) this.met = false;
    return atRest(this.moments, again ? 0 : this.state.at);
  }
  /** From one of them on: its tab was pressed. */
  turnTo(at) { this.met = true; this.set({ ...atRest(this.moments, at), over: false }); }

  now(change) { this.draw({ now: { ...this.state.now, ...change } }); }
  paid(text) { this.set({ status: text, paid: true }); }

  get opens() { return this.met ? this.moments[this.state.at].opens : "show-you"; }

  async play() {
    if (!this.met) await this.greet();
    this.met = true;
    for (let { at } = this.state; at < this.moments.length; at += 1) {
      if (at !== this.state.at) {
        this.draw({ ...atRest(this.moments, at), status: "", coming: this.moments[at].opens });
        this.bird.toPerch(420, 60);
        await this.stay(260);
      }
      await this.moments[at].play(this);
      await this.stay(at < this.moments.length - 1 ? 760 : 300);
    }
    await this.leave();
  }

  async greet() {
    await this.stay(120);
    await this.say("show-you");
    this.bird.do("done");
    await this.stay(480);
    await this.say("show");
    await this.stay(260);
  }

  /** And off to the download buttons, if they're in sight. */
  async leave() {
    const { bird } = this;
    if (!bird.settled) await bird.toPerch(560, 70);
    this.status("");
    await this.say("end");
    const row = this.buttons?.(), box = row?.firstElementChild?.getBoundingClientRect();
    if (box && box.bottom < window.innerHeight) {
      // Beside them: before the first if there's room, or else after the last.
      const before = box.left > 96, at = bird.beyond(before ? row.firstElementChild : row.lastElementChild);
      await bird.fly([before ? at.x - 42 : at.x + at.wide + 52, at.y + at.tall], 1000, 130, 0.42);
      bird.left = !before;
    }
    bird.do("done");
    await this.stay(500);
  }
}
