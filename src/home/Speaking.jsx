import { useEffect, useRef, useState } from "react";
import { New, Section, sitePath } from "../Parts";
import { settingAsks, settingRows, spoken } from "../content";

// Murmur's voice: three real recordings of it, each drawn as specks that turn coral as it's said, and a working
// example of changing its settings by asking.

const TALL = 9;

/** The recording as specks: a column for each moment, as tall as it's loud. */
function Specks({ loud }) {
  return (
    <svg viewBox={`0 0 ${loud.length * 10} ${(2 * TALL + 1) * 10}`} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      {loud.map((tall, x) => Array.from({ length: 2 * tall + 1 }, (_, i) => (
        <circle key={`${x}-${i}`} cx={x * 10 + 5} cy={(TALL - tall + i) * 10 + 5} r={tall ? 3.1 : 1.7} />
      )))}
    </svg>
  );
}

const Play = () => <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.6v10.8L13.4 8z" fill="currentColor" /></svg>;
const Pause = () => <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 3h3v10H4zM9 3h3v10H9z" fill="currentColor" /></svg>;

function Player() {
  const [now, setNow] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [at, setAt] = useState(0);
  const [problem, setProblem] = useState(false);
  const audio = useRef(null);
  const line = spoken[now];

  // Where it is, every frame while it plays (the browser itself says so only four times a second).
  useEffect(() => {
    if (!playing) return undefined;
    let frame = requestAnimationFrame(function follow() {
      setAt(audio.current?.currentTime ?? 0);
      frame = requestAnimationFrame(follow);
    });
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  const start = () => {
    setProblem(false);
    audio.current.play().catch((error) => { if (error.name !== "AbortError") setProblem(true); });
  };
  const choose = (i) => {
    if (i === now) return playing ? audio.current.pause() : start();
    setNow(i);
    setAt(0);
    // The new recording, from its start, in the same click: browsers play sound only for one.
    audio.current.src = sitePath(`media/voice/${spoken[i].id}.mp3`);
    return start();
  };
  const jump = (event) => {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    const to = Math.min(1, Math.max(0, (event.clientX - left) / width)) * line.length;
    audio.current.currentTime = to;
    setAt(to);
    if (!playing) start();
  };

  return (
    <div className="aloud">
      <ul className="aloud-list">
        {spoken.map((s, i) => (
          <li key={s.id} className={i === now ? "on" : ""}>
            <button type="button" onClick={() => choose(i)} aria-pressed={i === now && playing}>
              <i>{i === now && playing ? <Pause /> : <Play />}</i><span>“{s.asked}”<small>{s.voice}</small></span>
            </button>
          </li>
        ))}
      </ul>
      <div className="aloud-says">
        <div className="specks" onClick={jump} style={{ "--said": `${(100 * at) / line.length}%` }}>
          <Specks loud={line.loud} />
          <div className="specks-said"><Specks loud={line.loud} /></div>
        </div>
        <p lang={line.lang}>{line.words.map(([word, from], i) => <span key={i} className={at > 0 && at >= from - 0.05 ? "heard-word" : ""}>{word} </span>)}</p>
        {problem && <p className="small" role="status">Your browser didn’t play the sound. Try the button again.</p>}
      </div>
      <audio ref={audio} preload="none" src={sitePath(`media/voice/${spoken[0].id}.mp3`)}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => { setPlaying(false); setAt(0); }} />
    </div>
  );
}

function BySaying() {
  const [values, setValues] = useState(() => Object.fromEntries(settingRows.map(([id, , value]) => [id, value])));
  const [last, setLast] = useState(null);
  return (
    <div className="two by-saying">
      <div>
        <h3>Change settings by asking</h3>
        <p>Murmur finds the switch and turns it, in English, Hindi or Hinglish. When a change matters more, it checks with you first.</p>
        <div className="chips">
          {settingAsks.map((ask) => (
            <button key={ask.said} type="button" onClick={() => { setValues((v) => ({ ...v, [ask.id]: ask.to })); setLast({ ...ask, again: values[ask.id] === ask.to }); }}>{ask.said}</button>
          ))}
        </div>
        <p className="heard" role="status">{last ? (last.again && last.already) || last.reply : ""}</p>
      </div>
      <div className="plan">
        <p className="plan-top">Murmur’s settings<span>Try it</span></p>
        <ul>{settingRows.map(([id, name]) => (
          <li key={`${id}${last?.id === id ? last.said : ""}`} className={last?.id === id ? "in" : ""}><b>{name}</b><span className={`set-to${values[id] === "Off" ? " off" : ""}`}>{values[id]}</span></li>
        ))}</ul>
      </div>
    </div>
  );
}

export default function Speaking() {
  return (
    <Section id="speaks" name="Spoken answers" labelledBy="speaks-title">
      <div className="two low">
        <h2 id="speaks-title">Ask out loud.<br />Hear the answer.</h2>
        <p className="lede">Murmur reads its answers to you, so your eyes can stay on what you’re doing. Its English voice comes inside the app and is made on your own computer, even offline. <New in="1.14" /></p>
      </div>
      <Player />
      <p className="small aloud-note">These are real recordings: the English ones made by the app’s own voice, the Hinglish one by Sarvam’s. On the Mac, Live reads its answers out, and you can have every command do it, or none. On Windows, turn on Speak answers in Settings. Hindi and Hinglish use Sarvam’s voice with your own Sarvam key, and the answer’s text goes to Sarvam for that.</p>
      <BySaying />
    </Section>
  );
}
