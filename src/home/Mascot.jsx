import { useEffect, useRef } from "react";
import { art } from "../Parts";
import { opened } from "../picture";

// Live mode's starling, as the app shows it since 1.13 (murmur-app: Sources/VoiceKit/LiveMascot.swift): its four moves,
// the app's own frames (Resources/Mascot) packed ten to a row, over a light in the state's colour. The measurements are
// the app's, in `em`, so .starling's font-size is its scale; the light is in styles.css.

const WIDE = 236, TALL = 260, ROW = 10;
// How many frames each move has, and how many a second: every other one of the app's, but all of the quick hop.
const moves = { idle: [60, 15], listening: [30, 15], thinking: [45, 15], done: [54, 30] };
// One move gives way to the next in this many ms. The old one stays whole at first, so the bird never goes see-through.
const CHANGE = 200;

/** Which of the four moves shows for a state (the app's MascotClip). */
const moveFor = (look, tone) => (tone === "done" ? "done" : look === "listening" ? "listening" : look === "resting" ? "idle" : "thinking");

/** The frame `ms` after a move began: the hop plays once and stays on its check mark, the others go round. */
function frameAt(move, ms) {
  const [count, rate] = moves[move];
  const n = Math.floor((Math.max(0, ms) * rate) / 1000);
  return move === "done" ? Math.min(n, count - 1) : n % count;
}

function Bird({ move }) {
  const ref = useRef(null);
  const wanted = useRef(move);
  wanted.current = move;
  useEffect(() => {
    const canvas = ref.current, paper = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sheets = {};
    let frame = 0, now = { move: wanted.current, began: performance.now() }, before = null;
    const draw = ({ move: m, began }, time, solid) => {
      const sheet = sheets[m];
      if (!sheet) return false;
      const i = still.matches ? (m === "done" ? moves.done[0] - 1 : 0) : frameAt(m, time - began);
      paper.globalAlpha = solid;
      paper.drawImage(sheet, (i % ROW) * WIDE, Math.floor(i / ROW) * TALL, WIDE, TALL, 0, 0, WIDE, TALL);
      return true;
    };
    const step = (time) => {
      frame = requestAnimationFrame(step);
      if (wanted.current !== now.move) {
        before = now;
        now = { move: wanted.current, began: time };
      }
      const p = still.matches ? 1 : Math.min(1, (time - now.began) / CHANGE);
      paper.clearRect(0, 0, WIDE, TALL);
      if (before && p < 1) draw(before, time, p < 0.5 ? 1 : 2 * (1 - p));
      // Its frames still on their way: the move before stays.
      if (!draw(now, time, before ? p : 1) && before) draw(before, time, 1);
    };
    // The frames are fetched when the section is near, and it moves only while it's on screen.
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      for (const m of Object.keys(moves)) opened(art(`bird/${m}`)).then((sheet) => { sheets[m] = sheet; }, () => {});
    }, { rootMargin: "900px" });
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(step);
    });
    near.observe(canvas);
    seen.observe(canvas);
    return () => { cancelAnimationFrame(frame); near.disconnect(); seen.disconnect(); };
  }, []);
  return <canvas ref={ref} width={WIDE} height={TALL} />;
}

const marks = {
  waiting: <path fill="currentColor" d="M7.2 21c-1.2 0-2.3-.6-3-1.6L1.9 15.6c-.5-.8.6-1.9 1.5-1.3L5.4 16V6.3c0-1.5 2.1-1.5 2.1 0V11h.5V4.2c0-1.5 2.2-1.5 2.2 0V11h.5V5c0-1.5 2.1-1.5 2.1 0v6.5h.5V7.3c0-1.4 2-1.4 2 0V15.5c0 3.4-2.3 5.5-5.3 5.5z" transform="translate(2.5 -.5)" />,
  problem: <path d="M12 4.5v9.5M12 19.3v.1" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />,
};

/** `look`: resting, listening, thinking or working. `tone`: nothing, waiting, done or problem. */
export default function Mascot({ look = "resting", tone = "" }) {
  return (
    <div className={`starling is-${look}${tone ? ` tone-${tone}` : ""}`} aria-hidden="true">
      <span className="starling-light" />
      <Bird move={moveFor(look, tone)} />
      {marks[tone] && <span className="starling-mark"><svg viewBox="0 0 24 24">{marks[tone]}</svg></span>}
    </div>
  );
}

/** What's under the starling: the frosted caption, or the card when a task waits for you. */
export function Caption({ state }) {
  if (state.ask) {
    return (
      <div className="orb-card">
        <p className="orb-card-word">Waiting for you</p>
        <p>{state.ask}</p>
        <p className="orb-card-buttons"><span>Done</span><span>Stop</span></p>
        <small>Or say “done”, or your answer.</small>
      </div>
    );
  }
  return (
    <p className="orb-caption">
      {state.dot && <i className={`orb-dot tone-${state.tone || "usual"}`} />}
      {state.bars && <span className="orb-bars"><i /><i /><i /></span>}
      {state.label && <b>{state.label}</b>}
      {state.caption}
    </p>
  );
}
