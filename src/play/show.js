import { useEffect, useReducer } from "react";
import { flushSync } from "react-dom";
import { voice } from "./voice";

// The page plays itself. Press once, on a key or with the space bar, and that part runs from start to end, out loud, with
// nothing more to press. From then on every part starts by itself when it comes in front of the visitor. Press again to
// pause, and again to go on.

const SETTLED = 320;   // how long a part has to have been in front, in ms: no starting things someone is scrolling past

/** Something the space bar already does a job for. */
const busy = (el) => Boolean(el?.closest?.("input, textarea, select, button, summary, a, [contenteditable]"));

class Show {
  constructor() {
    Object.assign(this, {
      parts: new Set(),
      now: null,        // the part that's playing, or paused
      on: false,        // it was pressed and isn't paused: parts start by themselves
      begun: false,     // it was pressed at least once
      sound: true,
      front: null, since: 0,
      due: null, keeper: null, timer: 0,   // the reminder (later.js, home/Reminder.jsx)
      company: null,    // the starling, which comes along (along.js)
      watchers: new Set(),
    });
  }

  watch = (again) => { this.watchers.add(again); return () => this.watchers.delete(again); };
  tell() { this.watchers.forEach((again) => again()); }

  join(part) {
    this.parts.add(part);
    return () => { this.parts.delete(part); if (this.now === part) this.now = null; };
  }

  /** How much of the window's height a part fills. */
  fills(part) {
    const { top, bottom } = part.el.getBoundingClientRect();
    return (Math.min(bottom, window.innerHeight) - Math.max(top, 0)) / window.innerHeight;
  }
  /** The part that fills most of the window, if one fills half of it. */
  inFront() {
    let best = null, most = 0.5;
    for (const part of this.parts) { const filled = this.fills(part); if (filled > most) { most = filled; best = part; } }
    return best;
  }

  /** The key of a part, or the space bar with it in front. */
  press(part) {
    if (this.now !== part) this.play(part);
    else if (this.on) this.pause();
    else this.resume();
  }

  /** Runs a part, from where it says it is. */
  play(part) {
    voice.wake();
    voice.go();
    if (this.now && this.now !== part) this.now.rest();
    Object.assign(this, { now: part, on: true, begun: true });
    voice.bring(part.begins);
    part.run();
    this.tell();
  }
  /** A part got to its end. */
  over(part) { if (this.now === part) this.now = null; this.tell(); }

  pause() { this.on = false; this.now?.hold(true); voice.hold(); this.tell(); }
  resume() { this.on = true; this.now?.hold(false); voice.wake(); voice.go(); this.tell(); }
  hear(on) { this.sound = on; voice.set(on); this.tell(); }

  /** What's in front now: the part that was scrolled away from stops, and the one that came starts. */
  look() {
    if (document.hidden) return;
    const front = this.inFront(), time = performance.now();
    if (front !== this.front) { this.front = front; this.since = time; }
    if (!this.on || this.due || time - this.since < SETTLED) return;
    if (this.now && this.now !== front && this.fills(this.now) < 0.4) { this.now.rest(); this.now = null; this.tell(); }
    // The starling gets there first.
    if (!this.now && front && !front.state.over && (!this.company || this.company.at(front) || time - this.since > 2400)) this.play(front);
  }

  /** The space bar, M for the sound, and no playing to a page nobody is looking at. */
  listen() {
    const down = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.code === "KeyM" && this.begun && !event.target.closest?.("input, textarea, select")) this.hear(!this.sound);
      if (event.code !== "Space" || (busy(event.target) && !event.target.closest("[data-key]"))) return;
      const part = this.inFront();
      if (!part || (part.state.over && !event.target.closest("[data-key]"))) return;   // the page scrolls, as it always does
      event.preventDefault();
      if (!event.repeat) this.press(part);
    };
    // Space on the key itself would press it a second time as it comes up.
    const up = (event) => { if (event.code === "Space" && event.target.closest?.("[data-key]")) event.preventDefault(); };
    // A button clicked with a mouse doesn't keep the keyboard, or the next space would press it again.
    const click = (event) => { if (event.target.closest?.("button")) event.preventDefault(); };
    const hidden = () => { if (document.hidden) voice.hold(); else if (this.on) voice.go(); };
    const looking = setInterval(() => this.look(), 120);
    // The first words are there before anyone asks, so the first press is answered at once.
    const early = () => setTimeout(() => { if (!this.begun && !navigator.connection?.saveData) voice.bring("show-you", 2); }, 600);
    if (document.readyState === "complete") early(); else window.addEventListener("load", early, { once: true });
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("mousedown", click);
    document.addEventListener("visibilitychange", hidden);
    return () => {
      clearInterval(looking);
      window.removeEventListener("load", early);
      clearTimeout(this.timer);
      voice.hush();
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("mousedown", click);
      document.removeEventListener("visibilitychange", hidden);
      Object.assign(this, { now: null, on: false, due: null });
    };
  }

  /** Brings a note in `ms`, between two parts. `keeper` has it until then: take() hands over the bird, back() gets it back. */
  remind(ms, keeper) {
    this.forget();
    this.keeper = keeper;
    const ring = async () => {
      if (document.hidden || (this.now && this.on)) { this.timer = setTimeout(ring, 250); return; }
      this.due = { from: null };   // nothing else starts meanwhile
      if (this.company) this.company.lent = true;   // and the starling goes nowhere else
      const near = await keeper.take(), from = this.company?.lend() ?? near;
      this.due = { from: from ? { ...from, near: true } : { x: window.innerWidth * 0.53, y: -40, size: 0.5 } };
      flushSync(() => this.tell());   // at once, or it'd be gone for a moment
    };
    this.timer = setTimeout(ring, ms);
  }
  forget() { clearTimeout(this.timer); }
  /** The note was read. `at`: where the starling goes on from. */
  thanks(at) {
    this.due = null;
    this.keeper?.back();
    if (at) this.company?.back(at);
    this.since = performance.now();
    this.tell();
  }
}

export const show = new Show();

/** Draws again whenever the show starts, stops or is muted. */
export function useShow() {
  const [, again] = useReducer((n) => n + 1, 0);
  useEffect(() => show.watch(again), []);
  return show;
}
