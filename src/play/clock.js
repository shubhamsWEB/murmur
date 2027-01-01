// The time a part of the page runs by. It stands still while the show is paused and while nobody can see the page, and so
// does everything that waits on it.

export class Clock {
  constructor() { Object.assign(this, { now: 0, last: 0, held: false, waiting: [] }); }

  /** Once a frame, with the browser's own time. */
  tick(time) {
    const step = this.last ? Math.min(80, time - this.last) : 0;
    this.last = time;
    if (this.held) return;
    this.now += step;
    const due = this.waiting.filter((w) => w.at <= this.now);
    if (!due.length) return;
    this.waiting = this.waiting.filter((w) => w.at > this.now);
    due.sort((a, b) => a.at - b.at).forEach((w) => w.go());
  }

  in(ms, go) { this.waiting.push({ at: this.now + ms, go }); }
  clear() { this.waiting = []; }
}
