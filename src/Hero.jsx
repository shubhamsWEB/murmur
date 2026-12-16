import { useEffect, useRef, useState } from "react";
import { Bird } from "./Bird";
import { heroModes } from "./content";

// The top of the page: one sentence said seven ways, and Murmur doing each one in a Mac window. A tab changes the
// headline's last word, what you say, and what happens on the screen. It plays by itself while it's on screen; a tab
// picks one and stops the tour. Before the page's script runs, and for people who've asked for less motion, it shows
// the first one, finished. Every name is made up.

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

const Caret = () => <span className="caret" aria-hidden="true" />;

function Window({ title, className = "", dark = false, children }) {
  return (
    <div className={`hs-win${dark ? " dark" : ""} ${className}`}>
      <div className="hs-bar"><span className="hs-lights" aria-hidden="true"><i /><i /><i /></span><span className="hs-title">{title}</span></div>
      {children}
    </div>
  );
}

function Panel({ head, className = "", children, foot }) {
  return (
    <div className={`hs-panel ${className}`}>
      <div className="hs-panel-head">{head}</div>
      {children}
      {foot && <div className="hs-panel-foot">{foot}</div>}
    </div>
  );
}

const Face = ({ letter, tint }) => <span className={`hs-face ${tint}`} aria-hidden="true">{letter}</span>;
const Murmur = ({ children }) => <><Bird />{children}</>;

function Write({ phase }) {
  return (
    <Window title="# launch" className="hs-chat-win">
      <div className="hs-chat">
        <div className="hs-side" aria-hidden="true">
          <b>Lighthouse</b><span># general</span><span className="on"># launch</span><span># design</span><span># random</span>
          <em>Messages</em><span>Priya</span><span>Arjun</span>
        </div>
        <div className="hs-thread">
          <ul>
            <li><Face letter="P" tint="peach" /><div><b>Priya</b> <time>9:02</time><p>Standup in five. Is everyone here?</p></div></li>
            <li><Face letter="A" tint="sage" /><div><b>Arjun</b> <time>9:02</time><p>I’m in.</p></div></li>
            <li><Face letter="M" tint="lilac" /><div><b>Meera</b> <time>9:03</time><p>Joining from the cab, two minutes.</p></div></li>
          </ul>
          <p className="hs-compose">{phase === 2 ? <span className="arrive">Running ten minutes late, start without me.</span> : <Caret />}</p>
        </div>
      </div>
    </Window>
  );
}

function Reply({ phase }) {
  return (
    <Window title="Priya Shah" className="hs-reply-win">
      <div className="hs-dm">
        <div className="hs-dm-thread"><span className="hs-day">Today</span><p className="hs-bubble">Can you join the Acme review at 4? <time>3:12</time></p></div>
        <div className="hs-dm-foot">
          {phase === 2 && <span className="hs-chip arrive"><Bird />Written from your note “yes but after 5”</span>}
          <p className="hs-compose">{phase === 2 ? <span className="arrive">Yes, I can join, but only after 5. Does that work?</span> : <>yes but after 5{phase === 0 && <Caret />}</>}</p>
          {phase === 2 && <span className="hs-small arrive">Not sent. Read it, change it or send it yourself; ⌘Z takes it back.</span>}
        </div>
      </div>
    </Window>
  );
}

function Ask({ phase }) {
  return (
    <>
      <Window title="Mail" className="hs-ctx hs-mail-win">
        <div className="hs-mail">
          <div className="hs-from"><Face letter="P" tint="peach" /><div><b>Priya Shah</b><span>To you, Tuesday at 9:40</span></div></div>
          <b className="hs-subject">The Q3 deck</b>
          <div className="hs-lines" aria-hidden="true">{[96, 88, 92, 70, 94, 84, 90, 52].map((w, i) => <i key={i} style={{ width: `${w}%` }} />)}</div>
        </div>
      </Window>
      <Panel className="hs-answer" head={<Murmur>What she needs</Murmur>} foot="Read from the window in front of you">
        {phase === 2 ? (
          <ul className="hs-points arrive">
            <li>The Q3 deck, with the new pricing slide.</li>
            <li>By Friday at 5, before the board call.</li>
            <li>A yes or no on the launch date.</li>
          </ul>
        ) : <p className="hs-wait">{phase === 1 ? "Reading the email…" : "Listening"}</p>}
      </Panel>
    </>
  );
}

const jobSteps = ["Find your resume", "Open the chat with Arjun", "Attach Resume 2026.pdf", "Show you the message", "Send after your yes"];

function Do({ phase, still }) {
  // The steps tick off one by one once it's working, and it stops at the message, waiting for your yes.
  const [done, setDone] = useState(3);
  useEffect(() => {
    if (still) { setDone(3); return undefined; }
    if (phase < 2) { setDone(0); return undefined; }
    const timer = setInterval(() => setDone((d) => Math.min(3, d + 1)), 650);
    return () => clearInterval(timer);
  }, [phase, still]);
  return (
    <>
      <Window title="Arjun" className="hs-ctx hs-do-win">
        <div className="hs-dm">
          <div className="hs-dm-thread"><p className="hs-bubble">Can you send me your resume before Friday?</p></div>
          {done >= 3 && (
            <div className="hs-compose hs-attached arrive">
              <span className="hs-file"><svg viewBox="0 0 14 16" aria-hidden="true"><path d="M1 1h8l4 4v10H1z" /></svg>Resume 2026.pdf</span>
              <span>Here’s my resume.</span>
            </div>
          )}
        </div>
      </Window>
      <Panel className="hs-task" head={<Murmur>Send my resume to Arjun</Murmur>} foot={<><kbd>esc</kbd> stops it at any step</>}>
        <ol className="hs-steps">
          {jobSteps.map((step, i) => (
            <li key={step} className={i < done ? "done" : i === done && phase === 2 ? "now" : ""}><span aria-hidden="true" />{step}</li>
          ))}
        </ol>
        {done >= 3 && <div className="hs-ask arrive" aria-hidden="true"><span className="yes">Send</span><span>Not now</span></div>}
      </Panel>
    </>
  );
}

const results = [
  ["doc", "Lease 2025.pdf", "Documents, Home", <>Page 4: “<b>Pets</b> are allowed with the landlord’s written consent…”</>],
  ["doc", "House rules.docx", "Documents, Home", <>“No <b>pets</b> in the shared garden after 10 pm.”</>],
  ["photo", "IMG_2041.jpg", "Pictures", "A photo of the signed lease, page 4"],
];

function Find({ phase, said }) {
  return (
    <div className="hs-panel hs-search">
      <div className="hs-query"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M16.5 16.5L21 21" /></svg><span>{said.replace(/\.$/, "").toLowerCase()}</span>{phase < 2 && <Caret />}</div>
      {phase === 2 ? (
        <ul className="hs-results arrive">
          {results.map(([kind, name, where, text], i) => (
            <li key={name} className={i === 0 ? "on" : ""}>
              <span className={`hs-icon ${kind}`} aria-hidden="true" />
              <div><p><b>{name}</b> <span>{where}</span></p><p>{text}</p></div>
            </li>
          ))}
        </ul>
      ) : <p className="hs-wait">{phase === 1 ? "Searching inside your files…" : "Listening"}</p>}
      <p className="hs-panel-foot">Searched only the folders you chose, on this computer</p>
    </div>
  );
}

function Meet({ phase }) {
  return (
    <>
      <Window title="Weekly API review" className="hs-ctx hs-call-win" dark>
        <div className="hs-tiles" aria-hidden="true">
          <div className="speaking"><Face letter="P" tint="peach" /><span>Priya</span></div>
          <div><Face letter="A" tint="sage" /><span>Arjun</span></div>
        </div>
        <p className="hs-caption"><b>Priya</b> How would you rate-limit the public API?</p>
      </Window>
      <Panel className="hs-notes" head={<><span className="hs-rec" aria-hidden="true" />Meeting notes<em>Your answer</em></>}
        foot={<><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z" /><path d="M4 20L20 4" /></svg>Hidden from the screen share</>}>
        {phase === 2 ? (
          <div className="hs-said arrive">
            <p className="hs-lead">I’d use a token bucket per API key, kept in Redis.</p>
            <ul><li>Each key refills at a fixed rate.</li><li>Out of tokens: 429, with Retry-After.</li></ul>
            <p className="hs-decided"><b>Decided</b> Limits per plan, launch Friday</p>
          </div>
        ) : <p className="hs-wait">{phase === 1 ? "Drafting an answer…" : "Listening to the call"}</p>}
      </Panel>
    </>
  );
}

const cards = [["Priya Shah", "Your manager. On Slack."], ["Asked of you", "The Q3 deck, by Friday."], ["Coming up", "Flight to Raipur, Sun 10:15."]];

function Remember({ phase }) {
  return (
    <Panel className="hs-recall" head={<Murmur>Murmur</Murmur>}>
      <div className="hs-recall-body">
        <p className="hs-asked">When’s my flight?</p>
        {phase === 2 ? (
          <div className="hs-told arrive">
            <Bird />
            <div><p>Sunday at 10:15, from Bengaluru, Terminal 1. Check-in closes at 09:15.</p><span>From your booking email. Murmur reminds you the evening before.</span></div>
          </div>
        ) : <p className="hs-wait">{phase === 1 ? "Looking in your memory…" : "Listening"}</p>}
        <ul className={`hs-cards${phase >= 1 ? " picked" : ""}`}>{cards.map(([title, text]) => <li key={title}><b>{title}</b><span>{text}</span></li>)}</ul>
      </div>
    </Panel>
  );
}

const apps = { type: "Chat", reply: "Chat", ask: "Mail", do: "Chat", find: "Murmur", meet: "Call", recall: "Murmur" };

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
  const scene = { type: <Write phase={phase} />, reply: <Reply phase={phase} />, ask: <Ask phase={phase} />, do: <Do phase={phase} still={still} />,
    find: <Find phase={phase} said={current.said} />, meet: <Meet phase={phase} />, recall: <Remember phase={phase} /> }[current.id];

  return (
    <section className="ha" id="top" aria-labelledby="ha-title">
      <div className="ha-copy">
        {stamp}
        <h1 id="ha-title">
          <span className="sr-only">Say it, and it’s typed, written, answered, done, found, noted or remembered.</span>
          <span aria-hidden="true">Say it, and it’s <span className="ha-word" key={current.word}>{current.word}</span></span>
        </h1>
        <p className="ha-lede">Free voice typing, an AI assistant and meeting notes for Mac and Windows. Hold a key and talk: Murmur types in any app, answers about your screen, does jobs across your apps, finds your files, takes notes in your calls and remembers your work, on your own computer.</p>
        <div className="ha-actions">{actions}</div>
        {install}
        <p className="ha-meta">{meta}</p>
      </div>

      <div className="ha-show">
        <div className="ha-tabs">
          <div role="tablist" aria-label="What Murmur does" onKeyDown={keys}>
            {heroModes.map((m, i) => (
              <button key={m.id} type="button" role="tab" id={`hero-tab-${m.id}`} aria-controls="hero-panel" aria-selected={i === mode}
                tabIndex={i === mode ? 0 : -1} onClick={() => pick(i)}>
                {m.tab}
                <span className="ha-fill" aria-hidden="true">
                  {i === mode && auto && !still && <i key={`${mode}-${seen}`} style={{ animationDuration: `${total}ms`, animationPlayState: seen ? "running" : "paused" }} />}
                </span>
              </button>
            ))}
          </div>
          {!still && (
            <button type="button" className="ha-play" onClick={() => { setAuto((a) => !a); if (!auto && phase === 2) { setMode((mode + 1) % heroModes.length); setPhase(0); } }}
              aria-label={auto ? "Pause the tour" : "Play the tour"}>
              <svg viewBox="0 0 24 24" aria-hidden="true">{auto ? <path d="M7 5h4v14H7zM13 5h4v14h-4z" /> : <path d="M8 5v14l11-7z" />}</svg>
            </button>
          )}
        </div>

        <div className="ha-desk" role="tabpanel" id="hero-panel" aria-labelledby={`hero-tab-${current.id}`} ref={stage}>
          <div className="ha-menubar" aria-hidden="true">
            <span className="ha-menus"><b>{apps[current.id]}</b><span>File</span><span>Edit</span><span>View</span><span>Window</span></span>
            <span className="ha-clock"><span className="ha-menubird"><Bird /></span><span>Wed 16 Dec</span><span>9:41</span></span>
          </div>
          <div className="ha-stage">
            <div className="ha-scene" key={current.id}>{scene}</div>
            <p className="ha-say">
              {meeting ? <span className="ha-dot" aria-hidden="true"><i /></span> : <span className={`ha-key${down ? " down" : ""}`} aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></svg>fn</span>}
              <span className="ha-said"><span className="ha-said-label">{current.label}</span><q>{said}{phase === 0 && !still && <Caret />}</q></span>
            </p>
            <div className={`ha-status ${pill}`} aria-hidden="true">
              <span className="ha-status-bird"><Bird tone="dark" /></span>
              {pill === "listening" && <span className="bars"><i /><i /><i /><i /><i /></span>}
              {pill === "working" && <span className="spinner" />}
              {pill === "done" && <span className="tick">✓</span>}
              <span>{pill === "listening" ? (meeting ? "Listening to the call" : "Listening") : pill === "working" ? "Working" : current.pill}</span>
            </div>
          </div>
        </div>
        <p className="ha-caption">{current.caption} Made-up names.</p>
      </div>
    </section>
  );
}
