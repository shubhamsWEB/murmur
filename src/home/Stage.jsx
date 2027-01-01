import { useRef } from "react";
import { GetIt } from "../Parts";
import { usePlayed } from "../play/use";
import { Director, atRest } from "../play/director";
import { toTry } from "../play/plays";
import { scenes } from "./Scenes";
import { Key, Starling } from "./Key";

// The first screen: what Murmur does, one thing at a time, on a Mac run by whoever's visiting. They press the key, which
// has the words on it, Murmur does it, and the headline's last word says what just happened.

export default function Stage(downloads) {
  const buttons = useRef(null);
  const { state, player, el, stage, keyProps } = usePlayed("stage", (show) => {
    const d = new Director(toTry, show);
    d.button = () => buttons.current?.querySelector(".go");
    return d;
  }, atRest(toTry));
  const { at, phase, now, status, paid } = state;
  const it = toTry[at], Scene = scenes[it.id];

  return (
    <section className={`today is-${it.id}`} id="top" aria-labelledby="hero-title" ref={el} data-phase={phase}>
      <div className="today-copy">
        <h1 id="hero-title">Say it, <br />and it’s<br /><span key={it.id} className={paid ? "true" : ""}>{it.word}</span></h1>
        <p className="lede" key={it.id}>{it.line}</p>
        <div className="buttons" ref={buttons}><GetIt {...downloads} /></div>
      </div>

      <div className="set-box"><div className="set" ref={stage}>
        <div className="lid" data-at="lid"><div className="screen"><Scene key={it.id} now={now} /></div></div>
        <div className="base" />
        <Key keyProps={keyProps} says={it.says} tap={it.tap} state={state} doing={status} done={phase === "done" ? status : ""} />
        <nav className="tabs" aria-label="What Murmur does">
          {toTry.map((m, i) => <button key={m.id} type="button" aria-current={i === at ? "true" : undefined} onClick={() => player.current.go(i)}>{m.name}</button>)}
        </nav>
        <Starling />
      </div></div>
      <ul className="sr-only">{toTry.map((m) => <li key={m.id}>{m.name}. {m.about}</li>)}</ul>
      <p className="sr-only" role="status">{paid ? it.after : ""}</p>
    </section>
  );
}
