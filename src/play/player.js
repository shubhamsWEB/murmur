import { flushSync } from "react-dom";
import { Starling } from "./starling";

// What every part of the page you can try shares: the key (press it and its words are said, then it happens), the
// starling, and a state that React draws. The first screen (director.js) and each part below it build on this.

const said = (word) => 110 + word.length * 30;   // how long a word takes to say, in ms

export class Player {
  constructor(start, show, bird) {
    this.state = { talking: false, heard: 0, busy: false, ...start };
    this.show = show;
    this.bird = new Starling(bird);
    this.timers = {};
    this.watched = true;
  }

  /** Changes what's drawn. `draw` has it drawn before going on, for when the bird needs to see where things are. */
  set(change) { this.state = { ...this.state, ...change }; this.show(this.state); }
  draw(change) { flushSync(() => this.set(change)); }

  wait(ms) { return this.bird.wait(ms); }
  later(name, ms, run) { clearTimeout(this.timers[name]); this.timers[name] = setTimeout(run, ms); }
  clear() { Object.values(this.timers).forEach(clearTimeout); this.timers = {}; }

  /** Takes over its part of the page, and moves the bird only while it can be seen. */
  attach(stage) {
    this.bird.attach(stage);
    this.eye = new IntersectionObserver(([entry]) => { this.watched = entry.isIntersecting; });
    this.eye.observe(stage);
    this.room = new ResizeObserver(() => this.bird.sit());
    this.room.observe(stage);
    const tick = (time) => { this.frame = requestAnimationFrame(tick); if (this.watched) { this.bird.draw(time); this.each?.(time); } };
    this.frame = requestAnimationFrame(tick);
  }
  detach() { cancelAnimationFrame(this.frame); this.eye?.disconnect(); this.room?.disconnect(); this.bird.stop(); this.clear(); }

  // Each part says what's on the key (line), whether it can be said now (ready), and what comes of it (said).

  /** The key goes down: its words, one by one, and then it happens. */
  press() {
    if (this.state.talking || this.state.busy || !this.ready()) return;
    this.words = this.line().split(" ");
    this.quick = false;
    this.draw({ talking: true, heard: 0 });
    this.listening();
    this.talk();
  }
  talk() {
    const { heard } = this.state;
    if (heard === this.words.length) { this.set({ talking: false }); this.said(); return; }
    this.set({ heard: heard + 1 });
    this.later("talk", this.quick ? 55 : said(this.words[heard]), () => this.talk());
  }
  /** It comes up again before the end: the rest is said quickly. So a click does the same as holding it. */
  release() {
    if (!this.state.talking || this.quick) return;
    this.quick = true;
    clearTimeout(this.timers.talk);
    this.talk();
  }
  ready() { return true; }
  listening() { this.bird.do("listen"); }
}
