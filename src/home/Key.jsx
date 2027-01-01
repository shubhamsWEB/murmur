import { Sheet } from "./drawings";

// What every part you can try is made of: the key, with what to say on it, and the starling.

const MOVES = ["idle", "listen", "think", "done"];

/** The starling, moved by play/starling.js: its four moves, its shadow and what it sometimes carries. */
export const Starling = ({ load = <Sheet small /> }) => (
  <>
    <i className="sprite-load" aria-hidden="true">{load}</i>
    <i className="sprite-shade" aria-hidden="true" />
    <div className="sprite" aria-hidden="true">{MOVES.map((move) => <i key={move} data-move={move} className={`moves-${move}`} />)}</div>
  </>
);

/** The app's own key, drawn: press it, click it or use the space bar, and what's on it is said. It's coral while it can
 * be pressed. `state`: the part's own (talking, heard, busy). `done`: what came of it, in place of the instruction.
 * `tap`: it's only pressed, nothing is said. */
export function Key({ keyProps, says, lang, state: { talking, heard, busy }, doing = "", done = "", tap = false, hint = tap ? "Press it" : "Hold to say it" }) {
  const words = says.split(" ");
  const look = talking ? "down" : busy || done ? "rest" : "ready";
  return (
    <button type="button" className={`key ${look}`} {...keyProps} aria-label={tap ? says : `Say: ${says}`}>
      <span lang={lang}>{words.map((w, i) => <i key={i} className={talking && i >= heard ? "unsaid" : ""}>{i ? " " : tap ? "" : "“"}{w}{i === words.length - 1 && !tap && "”"}</i>)}</span>
      <small>{talking ? <><Levels />Listening</> : busy ? doing : done || <>{hint}<kbd>space</kbd></>}</small>
    </button>
  );
}

/** The little bars that move while Murmur listens. */
const Levels = () => <i className="levels" aria-hidden="true"><i /><i /><i /></i>;
