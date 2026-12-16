import { useEffect, useRef, useState } from "react";
import { Bird } from "./Bird";
import { heroModes } from "./content";

// The top of the page, on a dark panel: the fn key in the middle of a murmuration, the flock of starlings Murmur is
// named after. Seven tabs underneath, one for each thing the key does; a tab changes the headline's last word, what
// you say and what Murmur does with it. It plays by itself while it's on screen; a tab picks one and stops the tour.
// Before the page's script runs, and for people who've asked for less motion, it shows the first one, finished.

const base = import.meta.env.BASE_URL;

function useOnScreen(ref) {
  const [seen, setSeen] = useState(true);
  useEffect(() => {
    if (!ref.current || typeof IntersectionObserver === "undefined") return undefined;
    const watch = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.2 });
    watch.observe(ref.current);
    return () => watch.disconnect();
  }, [ref]);
  return seen;
}

function useTyped(text, key, on) {
  const [count, setCount] = useState(text.length);
  useEffect(() => {
    if (!on) { setCount(text.length); return undefined; }
    setCount(0);
    const timer = setInterval(() => setCount((c) => {
      if (c >= text.length) { clearInterval(timer); return c; }
      return c + 1;
    }), 26);
    return () => clearInterval(timer);
  }, [text, key, on]);
  return text.slice(0, count);
}

function Globe() {
  return (
    <svg className="hb-globe" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
    </svg>
  );
}

export default function Hero({ stamp, actions, install, meta }) {
  const stage = useRef(null);
  const seen = useOnScreen(stage);
  const [mode, setMode] = useState(0);
  const [phase, setPhase] = useState(2); // 0 you say it · 1 Murmur works · 2 it's done
  const [auto, setAuto] = useState(false);
  const [still, setStill] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setStill(false);
    setAuto(true);
    setPhase(0);
  }, []);

  const current = heroModes[mode];
  const total = 800 + current.said.length * 26 + 900 + (current.hold || 4600);
  useEffect(() => {
    if (still || !seen) return undefined;
    if (phase === 2 && !auto) return undefined;
    const wait = phase === 0 ? 800 + current.said.length * 26 : phase === 1 ? 900 : current.hold || 4600;
    const timer = setTimeout(() => {
      if (phase < 2) setPhase(phase + 1);
      else { setMode((mode + 1) % heroModes.length); setPhase(0); }
    }, wait);
    return () => clearTimeout(timer);
  }, [mode, phase, auto, still, seen, current]);

  const pick = (i) => { setMode(i); setPhase(still ? 2 : 0); setAuto(false); };
  const keys = (event) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (mode + step + heroModes.length) % heroModes.length;
    pick(next);
    document.getElementById(`hero-tab-${heroModes[next].id}`)?.focus();
  };
  const said = useTyped(current.said, mode, phase === 0 && !still);
  const meeting = current.id === "meet";
  // The key is held while you talk; for a reply it's tapped once, as Murmur starts writing.
  const down = (phase === 0 && !meeting && current.id !== "reply") || (phase === 1 && current.id === "reply");
  const pill = phase === 0 ? "listening" : phase === 1 ? "working" : "done";

  return (
    <section className="hb" id="top" aria-labelledby="hb-title">
      <div className="hb-copy">
        {stamp}
        <h1 id="hb-title">
          <span className="sr-only">Say it, and it’s typed, written, answered, done, found, noted or remembered.</span>
          <span aria-hidden="true">Say it, and it’s <span className="hb-word" key={current.word}>{current.word}</span></span>
        </h1>
        <p className="hb-lede">Free voice typing, an AI assistant and meeting notes for Mac and Windows. Hold a key and talk: Murmur types in any app, answers about your screen, does jobs across your apps, finds your files, takes notes in your calls and remembers your work, on your own computer.</p>
        <div className="hb-actions">{actions}</div>
        {install}
      </div>

      <div className="hb-panel" role="tabpanel" id="hero-panel" aria-labelledby={`hero-tab-${current.id}`} ref={stage}>
        <div className="hb-stage">
          <img className="hb-flock" src={`${base}murmuration.svg`} alt="" width="1100" height="380" />
          <span className={`hb-key${down ? " down" : ""}${meeting ? " meeting" : ""}`} aria-hidden="true">
            {meeting ? <span className="hb-rec" /> : <><Globe /><b>fn</b></>}
          </span>
          <div className={`hb-status ${pill}`} aria-hidden="true">
            <span className="hb-status-bird"><Bird tone="dark" /></span>
            {pill === "listening" && <span className="bars"><i /><i /><i /><i /><i /></span>}
            {pill === "working" && <span className="spinner" />}
            {pill === "done" && <span className="tick">✓</span>}
            <span>{pill === "listening" ? (meeting ? "Listening to the call" : "Listening") : pill === "working" ? "Working" : current.pill}</span>
          </div>
        </div>
        <p className="hb-say">
          <span className="hb-say-label">{current.label}</span>
          <q className="hb-said">{said}{phase === 0 && !still && <span className="caret" aria-hidden="true" />}</q>
        </p>
      </div>

      <div className="hb-tabs">
        <div role="tablist" aria-label="What Murmur does" onKeyDown={keys}>
          {heroModes.map((m, i) => (
            <button key={m.id} type="button" role="tab" id={`hero-tab-${m.id}`} aria-controls="hero-panel" aria-selected={i === mode}
              tabIndex={i === mode ? 0 : -1} onClick={() => pick(i)}>
              {m.tab}
              <span className="hb-fill" aria-hidden="true">
                {i === mode && auto && !still && <i key={`${mode}-${seen}`} style={{ animationDuration: `${total}ms`, animationPlayState: seen ? "running" : "paused" }} />}
              </span>
            </button>
          ))}
        </div>
        {!still && (
          <button type="button" className="hb-play" onClick={() => { setAuto((a) => !a); if (!auto && phase === 2) { setMode((mode + 1) % heroModes.length); setPhase(0); } }}
            aria-label={auto ? "Pause the tour" : "Play the tour"}>
            <svg viewBox="0 0 24 24" aria-hidden="true">{auto ? <path d="M7 5h4v14H7zM13 5h4v14h-4z" /> : <path d="M8 5v14l11-7z" />}</svg>
          </button>
        )}
      </div>
      <p className="hb-meta">{meta}</p>
    </section>
  );
}
