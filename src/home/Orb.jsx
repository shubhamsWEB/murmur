// Live mode's orb, as the app draws it (murmur-app: Sources/VoiceKit/LiveBar.swift): a dark glass sphere, 84 points
// across, with the bird in coral inside it and a thin bright ring round it. The measurements are the app's, in `em`, so
// .orb's font-size is its scale; the movement is in styles.css, at the app's speeds.

const wing = "M31 60 q4.5 -8 9 0 t9 0 t9 0";

function Bird({ listening }) {
  return (
    <svg className="orb-bird" viewBox={listening ? "-17.5 8.75 144 96" : "-11 15.75 123 82"}>
      <mask id="orb-cut">
        <rect x="-20" y="0" width="150" height="120" fill="#fff" />
        <circle cx="69" cy="39" r="2.6" fill="#000" />
        <path d={wing} fill="none" stroke="#000" strokeWidth="4.6" strokeLinecap="round" />
      </mask>
      <g fill="#ff8a7a" mask="url(#orb-cut)">
        <path d="M30 58 L12 47 L16 67 Z" />
        <ellipse cx="48" cy="60" rx="24" ry="19" />
        <circle cx="66" cy="42" r="13" />
        <path d="M78 40.5 L89 44 L78 47.5 Z" />
      </g>
      {listening && <path d="M93.36 39.5 A7 7 0 0 1 93.36 48.5 M97.94 35.63 A13 13 0 0 1 97.94 52.37" fill="none" stroke="#ff8a7a" strokeWidth="3.4" strokeLinecap="round" />}
    </svg>
  );
}

const marks = {
  waiting: <path fill="currentColor" d="M7.2 21c-1.2 0-2.3-.6-3-1.6L1.9 15.6c-.5-.8.6-1.9 1.5-1.3L5.4 16V6.3c0-1.5 2.1-1.5 2.1 0V11h.5V4.2c0-1.5 2.2-1.5 2.2 0V11h.5V5c0-1.5 2.1-1.5 2.1 0v6.5h.5V7.3c0-1.4 2-1.4 2 0V15.5c0 3.4-2.3 5.5-5.3 5.5z" transform="translate(2.5 -.5)" />,
  done: <path d="M5 12.8l4.6 4.7L19.5 7" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />,
  problem: <path d="M12 4.5v9.5M12 19.3v.1" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />,
};

/** `look`: resting, listening, thinking or working. `tone`: nothing, waiting, done or problem. */
export default function Orb({ look = "resting", tone = "" }) {
  return (
    <div className={`orb is-${look}${tone ? ` tone-${tone}` : ""}`} aria-hidden="true">
      <span className="orb-bloom" />
      {look === "listening" && <><span className="orb-ripple" /><span className="orb-ripple later" /></>}
      {look === "working" && <><span className="orb-pulse" /><span className="orb-pulse later" /></>}
      <span className="orb-ring" />
      {look === "thinking" && <span className="orb-comet" />}
      <span className="orb-glass"><span className="orb-aura" /><Bird listening={look === "listening"} /></span>
      {tone && <span className="orb-mark"><svg viewBox="0 0 24 24">{marks[tone]}</svg></span>}
    </div>
  );
}

/** What's under the orb: the frosted caption, or the card when a task waits for you. */
export function OrbCaption({ state }) {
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
