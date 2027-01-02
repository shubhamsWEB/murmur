import { flushSync } from "react-dom";
import { Clock } from "./clock";
import { lines } from "./lines";
import { show } from "./show";
import { Starling } from "./starling";
import { voice } from "./voice";

// What every part of the page that plays shares: its clock, its starling, the voices, and a state that React draws. Each
// part has play(), which is all that happens in it from start to end, and fresh(), how it stands before that.

/** Not playing. `saying`: the line being said (lines.js) and how many of its words have been `heard`. `coming`: the one about
 * to be. `last`: the one before. `status`: what Murmur is doing meanwhile, in words. */
export const resting = { running: false, held: false, over: false, saying: null, heard: 0, coming: null, last: null, status: "" };

const never = new Promise(() => {});
const PRESSED = 190;   // the key goes down a moment before you talk

export class Player {
  constructor(start, draw, bird) {
    this.start = start;
    this.state = { ...resting, ...start };
    this.put = draw;
    this.clock = new Clock();
    this.bird = new Starling(bird, this.clock);
    this.line = null;
    this.watched = true;
  }

  /** Changes what's drawn. `draw` has it drawn before going on, for when the bird needs to see where things are. */
  set(change) { this.state = { ...this.state, ...change }; this.put(this.state); }
  draw(change) { flushSync(() => this.set(change)); }
  status(text) { this.set({ status: text }); }

  /** Waits for a movement (shorter with reduced motion), or for exactly as long as it says. */
  wait(ms) { return this.bird.wait(ms); }
  stay(ms) { return this.bird.stay(ms); }

  /** Takes over its part of the page, and runs only while it can be seen. */
  attach(stage, el) {
    this.el = el;
    this.key = el.querySelector("[data-key]");
    this.bird.attach(stage);
    this.eye = new IntersectionObserver(([entry]) => { this.watched = entry.isIntersecting; });
    this.eye.observe(stage);
    this.room = new ResizeObserver(() => this.bird.sit());
    this.room.observe(stage);
    const tick = (time) => {
      this.frame = requestAnimationFrame(tick);
      if (!this.watched) return;
      this.clock.tick(time);
      this.follow();
      this.bird.draw();
      this.each?.(time);
    };
    this.frame = requestAnimationFrame(tick);
  }
  detach() { cancelAnimationFrame(this.frame); this.eye?.disconnect(); this.room?.disconnect(); this.stop(); }

  /** Ends whatever was under way: nothing waiting on it goes on. */
  stop() {
    this.bird.stop();
    this.clock.clear();
    this.clock.held = false;
    if (this.line) { this.line = null; voice.hush(); }
    this.bird.loud = null;
  }

  /** From start to end. */
  async run() {
    this.stop();
    this.draw({ ...resting, ...this.fresh(this.state.over), running: true, coming: this.opens });
    if (!this.bird.settled) this.bird.toPerch(420, 60);
    await this.play();
    this.draw({ running: false, over: true, status: "" });
    show.over(this);
  }
  /** Scrolled away from: it stops, and stands as it did. */
  rest() {
    this.stop();
    this.draw({ ...resting, ...this.fresh(false) });
    this.bird.toPerch().then(() => this.bird.do("idle"));
  }
  hold(on) { this.clock.held = on; this.set({ held: on }); }
  fresh() { return this.start; }
  /** The line it begins with, if that comes at once. `begins`: the same, if it doesn't. */
  get opens() { return null; }
  get begins() { return this.opens; }

  /** Starts a line. Comes back as it begins, with `over`, its end, and `word(n)`, the moment its nth word is said. */
  async tell(id) {
    const line = lines[id], run = this.bird.stopped;
    this.set({ coming: id });
    const heard = await voice.ready(id, this.spoke ? 900 : 3000);
    this.spoke = true;
    if (this.bird.stopped !== run) return never;
    await this.stay(line.who === "you" ? PRESSED : 0);   // longer, if it has been paused meanwhile
    const from = this.clock.now;
    this.line = { ...line, from };
    this.draw({ saying: id, heard: 0, coming: null, ...(line.shown ? {} : { last: id }) });
    voice.play(heard);
    if (line.who === "you") this.listening();
    const over = this.stay(line.length * 1000).then(() => { this.line = null; this.bird.loud = null; this.set({ saying: null, heard: 0 }); });
    return { over, word: (n) => this.stay(Math.max(0, line.starts[n] * 1000 - (this.clock.now - from))) };
  }
  async say(id) { await (await this.tell(id)).over; }
  listening() { this.bird.do("listen"); }

  /** Keeps up with what's being said: its words, the bird's beak, and the bars on the key. */
  follow() {
    if (!this.line) return;
    const { starts, loud, who, from } = this.line, at = (this.clock.now - from) / 1000, now = Number(loud[Math.floor(at * 20)] ?? 0);
    if (who === "murmur") this.bird.loud = now; else this.key.style.setProperty("--loud", (now / 9).toFixed(2));
    let heard = 0;
    while (heard < starts.length && starts[heard] <= at + 0.05) heard += 1;
    if (heard !== this.state.heard) this.set({ heard });
  }
}
