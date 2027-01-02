import { longMail, promises, resumes } from "../content";
import { lines } from "../play/lines";
import { CatInBlanket, CatOnSofa, Person, Roll, Sheet } from "./drawings";
import { Words } from "./Key";

// What's on the Mac in each of the six. Each draws `now`, its own state, which play/plays.js changes step by step, and what's
// being said, if it's on the screen too. The data-at names are where the starling goes.

const words = (text) => text.split(" ");

function Type({ now }) {
  const says = lines["type-you"].text;
  return (
    <div className="scene chat">
      <p className="top">Lunch</p>
      <p><b>Priya</b> Ordering lunch. What do you want?</p>
      {now.sent && <p className="said"><b>You</b> {says}</p>}
      {now.saved && <p className="said"><b>Priya</b> Done. Ten minutes.</p>}
      <div className={`roll ${now.saved ? "in" : ""}`}><Roll /></div>
      <p className="box caret" data-at="box">{words(says).slice(0, now.typed).map((w, i) => <span className="word" key={i}>{w} </span>)}</p>
    </div>
  );
}

/** A mail too long for the screen. Once it's read, only the two lines that matter are left. */
function Ask({ now, saying, heard }) {
  let marked = 0;
  return (
    <div className={`scene mail ${now.reading ? "reading" : ""} ${now.folded ? "folded" : ""}`}>
      <p className="top" data-at="rule">The Q3 deck<span>Priya</span></p>
      <div className="letter"><div>
        {longMail.map((line, i) => {
          if (typeof line === "string") return <div className="extra" key={i}><p>{line}</p></div>;
          marked += 1;
          return <div key={i}><p>{line[0]}<mark className={now.found >= marked ? "on" : ""}>{line[1]}</mark>{line[2]}</p></div>;
        })}
      </div></div>
      <p className={`answer ${now.answered ? "in" : ""}`} data-at="answer"><Words of={lines.ask.text} heard={saying === "ask" ? heard : undefined} /></p>
    </div>
  );
}

function Do({ now }) {
  const last = resumes.length - 1;
  return (
    <div className={`scene folder ${now.chat ? "chatting" : ""}`}>
      <p className="top">Resumes</p>
      <div className="files">
        <i className="shelf" data-at="shelf" />
        {resumes.map((name, i) => (
          <div key={name} data-at={`file${i}`} className={`${now.looking === i ? "looked" : ""} ${i === last ? "latest" : ""} ${now.taken ? "gone" : ""}`}>
            <Sheet /><p>{name.slice(0, -4)}<wbr />.pdf</p>{i === last && <small>edited yesterday</small>}
          </div>
        ))}
      </div>
      <div className="whatsapp" data-at="chat">
        <p className="top">Arjun, on WhatsApp</p>
        <p>Got a resume you’re happy with?</p>
        <div className={`sent-file ${now.gone ? "in" : ""}`} data-at="sent"><Sheet small /><p>{resumes[last]}<small>Sent</small></p></div>
      </div>
    </div>
  );
}

// Fifty-seven things someone meant to tidy up: the same heap on every visit.
const heap = (() => {
  let a = 77;
  const r = () => { a = (a * 16807) % 2147483647; return a / 2147483647; };
  return Array.from({ length: 57 }, (_, i) => {
    const kind = i % 6, big = 0.86 + r() * 0.42, wide = [106, 86, 76, 112, 64, 92][kind] * big, tall = [70, 60, 94, 68, 84, 66][kind] * big;
    return { kind, wide, tall, x: 9 + r() * (528 - wide), y: 9 + r() * (412 - tall), turn: (r() - 0.5) * 26, late: r(), spin: (r() - 0.5) * 190, side: (r() - 0.5) * 90, z: i < 36 ? i % 19 : 24 + (i % 5) };
  });
})();
const px = (n) => `${n.toFixed(1)}px`;

function Find({ now }) {
  const found = `found ${now.tidy ? "tidy" : ""}`;
  return (
    <div className={`pile ${now.dropped ? "dropped" : ""}`} data-at="pile">
      {heap.map((h, i) => (
        <i key={i} className={`thing k${h.kind}`} style={{ left: `${(h.x / 5.47).toFixed(2)}%`, top: `${(h.y / 4.31).toFixed(2)}%`, "--wide": px(h.wide), "--tall": px(h.tall), zIndex: h.z, "--turn": `${h.turn.toFixed(1)}deg`, "--late": h.late.toFixed(3), "--spin": `${h.spin.toFixed(0)}deg`, "--side": px(h.side) }} />
      ))}
      <i className="matches" data-at="matches" />
      <div className={`${found} cat1`}><CatOnSofa /></div>
      <div className={`${found} cat2`}><CatInBlanket /></div>
      <div className={`${found} invoice`}><p><b>Sofa invoice.pdf</b></p><p>3-seater, colour: <mark className={now.tidy ? "on" : ""}>Blue Lagoon</mark></p></div>
    </div>
  );
}

function Meet({ now, saying }) {
  return (
    <div className="scene on-call">
      <div className={saying === "meet-priya" ? "talking" : ""}><Person eyes={[3, 2]} /><span>Priya</span></div>
      <div className={saying === "meet-you" ? "talking" : ""}><Person eyes={now.answered ? [4, -1] : [-3, 1]} /><span>You</span></div>
      <div className={`notes ${now.notes ? "on" : ""}`} data-at="panel">
        {now.notes === 0 && <p className="offer">Take notes of this call?</p>}
        {now.notes > 0 && <p className="said"><small>Decided</small>The release moves to Friday</p>}
        {now.notes > 1 && <p className="said"><small>To do</small>Share the design by Monday</p>}
        {now.asked && <p className="said"><small>Priya asks you</small>How would you rate-limit the public API?</p>}
        {now.answered && <p className="said"><small>You could say</small><b>A token bucket per API key, kept in Redis.</b></p>}
      </div>
    </div>
  );
}

function Remember({ now }) {
  return (
    <div className={`scene week ${now.kept ? "looking" : ""}`}>
      <p className="top">Promised this week</p>
      {promises.map(([line, app, who], i) => (
        <div key={app}>
          <div className={`win w${i} ${now.kept > i ? "empty" : ""}`}><p className="bar-line"><i /><i /><i />{app}</p></div>
          <i className={`place p${i}`} data-at={`place${i}`} />
          <p className={`promise v${i} ${now.kept > i ? "kept" : ""}`} data-at={`promise${i}`}>{line}<small>{app}. {who}</small></p>
        </div>
      ))}
    </div>
  );
}

export const scenes = { type: Type, ask: Ask, do: Do, find: Find, meet: Meet, remember: Remember };
