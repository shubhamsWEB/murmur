import { useRef } from "react";
import { GetIt } from "../Parts";
import { usePlayed } from "../play/use";
import { Director, atRest } from "../play/director";
import { toShow } from "../play/plays";
import { show } from "../play/show";
import { scenes } from "./Scenes";
import { Key, Starling } from "./Key";

// The first screen: Murmur shows what it does, on a Mac. One press and it plays from start to end, out loud; the
// headline's last word says what has just happened, and the tabs go to one of the six.

export default function Stage(downloads) {
  const buttons = useRef(null);
  const { state, player, el, stage, keyProps } = usePlayed((draw) => {
    const d = new Director(toShow, draw);
    d.buttons = () => buttons.current;
    return d;
  }, atRest(toShow));
  const { at, now, paid, saying, heard, running, over } = state;
  const it = toShow[at], Scene = scenes[it.id];
  const turnTo = (i) => { player.current.turnTo(i); show.play(player.current); };

  return (
    <section className={`today is-${it.id}`} id="top" aria-labelledby="hero-title" ref={el} data-part={running ? "playing" : over ? "over" : "waiting"}>
      <div className="today-copy">
        <h1 id="hero-title">Say it, <br />and it’s<br /><span key={it.id} className={paid ? "true" : ""}>{it.word}</span></h1>
        <p className="lede">Hold a key and talk. Murmur types it, answers it, or gets it done. Free and open source.</p>
        <div className="buttons" ref={buttons}><GetIt {...downloads} /></div>
      </div>

      <div className="set-box"><div className="set" ref={stage}>
        <div className="lid" data-at="lid"><div className="screen"><Scene key={it.id} now={now} saying={saying} heard={heard} /></div></div>
        <div className="base" />
        <Key keyProps={keyProps} state={state} first="show-you" hint="Press once. It plays by itself, with sound" again="Show me again" done="Or scroll on, there’s more" />
        <nav className="tabs" aria-label="What Murmur does">
          {toShow.map((m, i) => <button key={m.id} type="button" aria-current={i === at ? "true" : undefined} onClick={() => turnTo(i)}>{m.name}</button>)}
        </nav>
        <Starling />
      </div></div>
      <ul className="sr-only">{toShow.map((m) => <li key={m.id}>{m.name}. {m.about}</li>)}</ul>
    </section>
  );
}
