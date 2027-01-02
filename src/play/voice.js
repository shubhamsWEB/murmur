import { sitePath } from "../Parts";
import { lines } from "./lines";

// The recordings (public/media/say, listed in lines.js). Browsers play sound only once the visitor has pressed something, so
// it all starts with that press. With the sound off they play unheard, and the show keeps the same time.

const files = new Map(), sounds = new Map();
let context = null, out = null, playing = null, awake = Promise.resolve(), coming = [];

const pause = (ms) => new Promise((go) => { setTimeout(go, ms); });

/** A line's file, asked for once (and again if it didn't come). */
function file(id) {
  if (!files.has(id)) {
    files.set(id, fetch(sitePath(`media/say/${id}.mp3`)).then((r) => (r.ok ? r.arrayBuffer() : null)).catch(() => null)
      .then((bytes) => { if (!bytes) files.delete(id); return bytes; }));
  }
  return files.get(id);
}
/** The same, ready to be heard. Nothing, if it can't be: then its words are only shown. */
function sound(id) {
  if (!context) return Promise.resolve(null);
  if (!sounds.has(id)) {
    sounds.set(id, file(id).then((bytes) => (bytes ? context.decodeAudioData(bytes) : null)).catch(() => null)
      .then((heard) => { if (!heard) { sounds.delete(id); files.delete(id); } return heard; }));
  }
  return sounds.get(id);
}

export const voice = {
  on: true,

  /** In the visitor's own press. Headphones take a moment to wake up too. */
  wake() {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!context && Context) {
      context = new Context();
      out = context.createGain();
      out.gain.value = this.on ? 1 : 0;
      out.connect(context.destination);
      awake = Promise.race([context.resume().catch(() => {}), pause(600)]).then(() => pause(180));
    } else if (context?.state !== "running") context?.resume().catch(() => {});
  },

  /** Gets the lines from this one on ahead of time, two at once, in the order they come. `most`: no more than so many. */
  bring(from, most = Infinity) {
    const all = Object.keys(lines), list = all.slice(all.indexOf(from)).slice(0, most);
    coming = list;
    const next = async () => { while (coming === list && list.length) { const id = list.shift(); await (context ? sound(id) : file(id)); } };
    next();
    next();
  },

  /** A line to play, waited for, but not for long. */
  async ready(id, ms) { await awake; return Promise.race([sound(id), pause(ms)]); },

  play(heard) {
    this.hush();
    if (!heard) return;
    const source = context.createBufferSource(), level = context.createGain();
    source.buffer = heard;
    source.connect(level).connect(out);
    source.start();
    playing = { source, level };
  },

  /** Stops, without a click. */
  hush() {
    if (!playing) return;
    const { source, level } = playing;
    playing = null;
    if (context.state !== "running") { level.disconnect(); return; }
    level.gain.setTargetAtTime(0, context.currentTime, 0.03);
    source.stop(context.currentTime + 0.2);
  },

  hold() { context?.suspend().catch(() => {}); },
  go() { context?.resume().catch(() => {}); },
  set(on) {
    this.on = on;
    if (out) out.gain.setTargetAtTime(on ? 1 : 0, context.currentTime, 0.02);
  },
};
