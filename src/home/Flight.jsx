import { useState } from "react";
import { DownloadButton } from "../Parts";
import { useBeat } from "../motion";
import { acts, hearing } from "../content";
import { ActStack } from "./Acts";

// The top of the page: the headline beside a Mac that acts it out, then the pinned story of how speech becomes text.
// One canvas lies behind both, so the specks on the hero's paper are the birds that rise from it.

function Hero({ mac, windows, onWindows }) {
  const [act, setAct] = useState(0);
  useBeat(3800, () => { if (window.scrollY < window.innerHeight) setAct((i) => (i + 1) % acts.length); });
  const now = acts[act];
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <p className="side" aria-hidden="true">Voice for Mac and Windows</p>
      <div className="hero-copy">
        <h1 id="hero-title">Say it,<br />and it’s <span>{now.word}</span></h1>
        <p className="lede">Hold a key and talk. Murmur types it, answers it, or does it, in any app on your computer. It’s free, and the code is open.</p>
        <div className="buttons">
          {onWindows ? <DownloadButton os="windows" href={windows} /> : <DownloadButton os="mac" href={mac} />}
          <a className="quiet" href="#voice">See how it works</a>
        </div>
        <p className="small">{onWindows
          ? "64-bit Windows 10 and 11. Also for Macs with Apple silicon, on macOS 14 or later."
          : "Also for Windows 10 and 11. Macs need Apple silicon and macOS 14 or later."}</p>
      </div>
      <div className="mac hero-mac" role="img" aria-label={`Murmur at work: ${now.label.toLowerCase()} “${now.said}” ${now.pill}.`}>
        <div className="mac-lid"><div className="mac-screen"><ActStack showing={act} /></div></div>
        <div className="mac-base" />
        <div className="mac-key"><kbd key={act}>fn</kbd><p><small>{now.label}</small>{now.said}</p></div>
      </div>
    </section>
  );
}

function Voice() {
  return (
    <section className="voice" id="voice" data-step="0" aria-labelledby="voice-title">
      <div className="pin">
        <p className="side" aria-hidden="true">How it hears you</p>
        <h2 id="voice-title">You think in a flock.<br />It lands in a line.</h2>
        <ol className="captions">
          {hearing.map(([text, small], i) => <li key={text}><b>({"ABCD"[i]})</b>{text}{small && <small>{small}</small>}</li>)}
        </ol>
      </div>
    </section>
  );
}

export default function Flight(props) {
  return (
    <div className="flight">
      <canvas id="voice-flock" role="img" aria-label="Specks on the paper rise as a flock of starlings, take the shape of a voice saying “um, let’s meet at 5, no, 6”, and land as the typed words: Let’s meet at 6." />
      <Hero {...props} />
      <Voice />
    </div>
  );
}
