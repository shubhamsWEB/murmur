import { liveLines } from "../content";
import { Player } from "./player";

// Live, to try: say one thing, then the next, without waiting for the first.

/** `at`: the line on the key. `show`: how the flats stand (apart, two, three). */
export const liveStart = { talking: false, heard: 0, at: 0, show: "apart", ringed: false, over: false };

export class LivePlay extends Player {
  constructor(show) { super(liveStart, show, { waits: 0.5, perch: () => this.over(this.state.show === "apart" ? "apart" : "two1", 0.72) }); }

  /** Over the top edge of a window, part of the way along it. */
  over(name, part) { const w = this.bird.at(name); return [w.x + w.wide * part, w.y + 1]; }

  line() { return liveLines[this.state.at]; }
  ready() {
    if (!this.state.over) return true;
    this.bird.stop();
    this.working = false;
    this.draw(liveStart);
    this.bird.toPerch().then(() => this.bird.do("idle"));
    return false;
  }
  listening() { if (!this.working) this.bird.do("listen"); }
  said() {
    const last = this.state.at === liveLines.length - 1;
    this.todo = [...(this.todo ?? []), last ? "another" : "compare"];
    this.set(last ? { busy: true } : { at: this.state.at + 1 });
    this.work();
  }

  async work() {
    if (this.working) return;
    this.working = true;
    while (this.todo.length) { await this.wait(240); await this[this.todo.shift()](); }
    this.working = false;
    if (this.state.busy) { this.set({ busy: false, over: true }); this.note?.("live"); }
  }

  async compare() {
    const { bird } = this;
    bird.do("think");
    await this.wait(500);
    this.draw({ show: "two" });
    await bird.fly(this.over("two1", 0.62), 620, 40, 0.42);
    bird.left = true;
    await this.wait(300);
    this.draw({ ringed: true });
    await this.wait(900);
    bird.do("done");
    await this.wait(900);
  }

  async another() {
    const { bird } = this;
    bird.do("think");
    await this.wait(400);
    this.draw({ show: "three" });
    await bird.fly(this.over("three2", 0.62), 760, 80);
    bird.left = true;
    await this.wait(500);
    bird.do("done");
    await this.wait(900);
  }
}
