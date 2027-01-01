import { Player } from "./player";

// Runs the first screen, one thing at a time: it waits with its small problem, the visitor says what's on the key, and
// its `play` does the rest, step by step (plays.js). Then the next one comes.

const ENJOY = 4200;   // how long what was done stays before the next one comes

/** One of them, waiting. `phase`: rest, working (Murmur does it) and done. `status`: what it's doing, in words. */
export const atRest = (moments, at = 0) => ({ at, phase: "rest", talking: false, heard: 0, busy: false, status: "", paid: false, now: { ...moments[at].start } });

export class Director extends Player {
  constructor(moments, show) {
    super(atRest(moments), show);
    this.moments = moments;
  }

  get moment() { return this.moments[this.state.at]; }

  now(change) { this.draw({ now: { ...this.state.now, ...change } }); }
  status(text) { this.set({ status: text }); }
  /** The payoff: the headline gets its word. */
  paid(text) { this.set({ status: text, paid: true }); this.note?.(this.moment.id); }

  /** Goes to one of them, waiting. */
  go(at) {
    this.bird.stop();
    this.clear();
    this.draw(atRest(this.moments, at));
    this.bird.toPerch().then(() => { if (!this.state.talking) this.bird.do("idle"); });
  }
  next() { this.go((this.state.at + 1) % this.moments.length); }

  press() { if (this.moment.tap && this.state.phase === "rest") this.said(); else super.press(); }
  line() { return this.moment.says; }
  ready() {
    if (this.state.phase !== "done") return true;
    this.next();   // on to the next one, without waiting
    return false;
  }

  async said() {
    this.set({ phase: "working", busy: true });
    this.bird.land();   // it may still have been on its way
    await this.moment.play(this);
    this.set({ phase: "done", busy: false });
    if (this.state.at === this.moments.length - 1) { this.end(); return; }
    const on = () => { if (!this.watched || document.hidden) this.later("next", 1000, on); else this.next(); };
    this.later("next", ENJOY, on);
  }

  /** After the last one the bird goes to the download button, if there is one in sight. */
  async end() {
    await this.wait(2600);
    const button = this.button?.();
    if (!button) return;
    const to = this.bird.beyond(button);
    await this.bird.fly([to.x - 42, to.y + to.tall], 1000, 130, 0.42);
    this.bird.left = false;
    this.bird.do("done");
  }
}
