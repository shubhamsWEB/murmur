import { lines } from "../play/lines";
import { Sheet } from "./drawings";

// What every part that plays is made of: the key, and the starling.

const MOVES = ["idle", "talk", "listen", "think", "done", "step", "fly"];

/** The starling, moved by play/starling.js: its pictures, its shadow and what it sometimes carries. */
export const Starling = ({ load = <Sheet small /> }) => (
  <>
    <i className="sprite-load" aria-hidden="true">{load}</i>
    <i className="sprite-shade" aria-hidden="true" />
    <div className="sprite" aria-hidden="true">{MOVES.map((move) => <i key={move} data-move={move} className={`moves-${move}`} />)}</div>
  </>
);

const Play = () => <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 2.8v10.4L13.2 8z" fill="currentColor" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /></svg>;
const Pause = () => <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.4 3.4v9.2M10.6 3.4v9.2" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>;
/** The little bars that move with the voice. */
const Levels = () => <i className="levels" aria-hidden="true"><i /><i /><i /></i>;

/** A line's words, the ones still to be said paler. */
export const Words = ({ of, heard = Infinity, quoted = false }) => {
  const words = of.split(" ");
  return words.map((word, i) => <i key={i} className={i < heard ? "" : "unsaid"}>{i ? " " : quoted ? "“" : ""}{word}{quoted && i === words.length - 1 ? "”" : ""}</i>);
};

/** The app's own key, drawn. Press it and its part plays, press it again and it pauses. Meanwhile it goes down by itself
 * whenever you'd be holding it, and shows what's being said. `first`: the line on it before it starts. `hint`: what
 * pressing it does. `done`: what came of it all. */
export function Key({ keyProps, state: { saying, coming, last, heard, running, held, over, status }, first, hint = "Press to hear it", again = "Play it again", done = "" }) {
  const line = lines[saying ?? coming];                                  // being said, or just about to be
  const said = running && line && !line.shown ? line : lines[last ?? first];   // some answers are on the Mac already
  const talking = running && said === line, yours = talking && said.who === "you" && !said.call;
  const look = held || !running ? (over && !running ? "over" : "ready") : yours ? "down" : "rest";

  let small = status;
  if (held) small = "Paused. Press to carry on";
  else if (!running) small = over ? done : <>{hint}<kbd>space</kbd></>;
  else if (yours) small = <><Levels />Listening</>;
  else if (line?.call) small = line.call;
  else if (line?.who === "murmur") small = "Murmur";

  return (
    <button type="button" className={`key ${look}`} {...keyProps} aria-label={held ? "Carry on" : running ? "Pause" : over ? again : `Play: ${said.text}`}>
      <b>{running && !held ? <Pause /> : <Play />}</b>
      <span lang={running && said.lang ? said.lang : undefined}>{over && !running ? again : <Words key={said.text} of={said.text} heard={talking ? heard * Boolean(saying) : Infinity} quoted={said.who !== "murmur"} />}</span>
      <small>{small}</small>
    </button>
  );
}
