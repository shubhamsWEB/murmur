import { secret } from "../content";
import { features, sitePath } from "../Parts";
import { privacyStart, PrivacyPlay } from "../play/privacy";
import { usePlayed } from "../play/use";
import { Jalebi } from "./drawings";
import { Key, Starling } from "./Key";

// Privacy, proved: a Mac with a Wi-Fi switch to turn off, where the words still land.

export default function Private() {
  const { state, player, el, stage, keyProps } = usePlayed("privacy", (show) => new PrivacyPlay(show), privacyStart);
  const { wifi, tried, typed, busy } = state;
  const landed = typed && !busy ? (wifi ? "Typed. Nothing left this computer" : "Typed, with the Wi-Fi off") : "";
  return (
    <section className="to-try paper" id="privacy" aria-labelledby="privacy-title" ref={el}>
      <div className="to-try-top">
        <h2 id="privacy-title">Your voice stays<br />on your computer.</h2>
        <p>Don’t take our word for it. Turn the Wi-Fi off and talk.</p>
      </div>
      <div className="at-home" ref={stage}>
        <div className="lid" data-at="lid"><div className="screen">
          <div className="wifi">
            <svg viewBox="0 0 30 24" aria-hidden="true" className={wifi ? "" : "off"}><path d="M2.5 9.5Q15-2.5 27.5 9.5M7.3 14.2Q15 7 22.7 14.2" fill="none" stroke="#171614" strokeWidth="2.6" strokeLinecap="round" /><circle cx="15" cy="19.5" r="2.6" fill="#171614" /></svg>
            <b id="wifi-label">Wi-Fi</b>
            <button type="button" role="switch" aria-checked={wifi} aria-labelledby="wifi-label" className={tried ? "" : "nudge"} onClick={() => player.current.flick()}><i /></button>
          </div>
          <p className="typed caret" data-at="line">{secret.split(" ").slice(0, typed).map((w, i) => <span className="word" key={i}>{w} </span>)}</p>
          <div className="plate"><Jalebi /></div>
        </div></div>
        <div className="base" />
        <Starling />
      </div>
      <Key keyProps={keyProps} says={secret} state={state} doing="Typing" done={landed} />
      <p className="aside">Online models are there if you want them. <a href={`${sitePath(features)}#privacy`}>What they see</a></p>
      <p className="sr-only" role="status">{landed}</p>
    </section>
  );
}
