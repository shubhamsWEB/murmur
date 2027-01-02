import { Player } from "./player";

// Live, played: one thing is asked for, then the next, without waiting for the first.

/** `flats`: how they stand (apart, two, three). */
export const liveStart = { flats: "apart", ringed: false };

export class LivePlay extends Player {
  constructor(draw) { super(liveStart, draw, { waits: 0.5, perch: () => this.above(this.state.flats === "apart" ? "apart" : "two1", 0.72) }); }

  /** Over the top edge of a window, part of the way along it. */
  above(name, part) { const w = this.bird.at(name); return [w.x + w.wide * part, w.y + 1]; }

  fresh() { this.working = false; return liveStart; }
  get opens() { return "live-you"; }
  /** It hears the second thing without looking up from the first. */
  listening() { if (!this.working) super.listening(); }

  async play() {
    await this.stay(250);
    await this.say("live-you");
    const first = this.compare();
    await this.stay(620);
    await this.say("live-you2");
    await first;
    await this.another();
    this.status("Both done");
    await this.say("live");
    this.bird.do("done");
    await this.stay(700);
  }

  async compare() {
    const { bird } = this;
    this.working = true;
    this.status("Comparing them");
    bird.do("think");
    await this.wait(500);
    this.draw({ flats: "two" });
    await bird.fly(this.above("two1", 0.62), 620, 40, 0.42);
    bird.left = true;
    await this.wait(300);
    this.draw({ ringed: true });
    await this.wait(900);
  }

  async another() {
    const { bird } = this;
    this.status("Adding it");
    bird.do("think");
    await this.wait(300);
    this.draw({ flats: "three" });
    await bird.fly(this.above("three2", 0.62), 760, 80);
    bird.left = true;
    await this.wait(300);
  }
}
