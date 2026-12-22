import { useState } from "react";
import { Face } from "../Icons";
import { Section } from "../Parts";
import { useBeat } from "../motion";
import { languages, meetingFacts, meetingSteps, memoryApps, memoryExamples } from "../content";

// What Murmur hears and keeps: meetings, memory and languages.

const Notes = ({ title, children }) => <>{title && <p className="faint">{title}</p>}<ul>{children}</ul></>;
// Murmur's panel at each step, and who's talking (0 Priya, 1 you).
const panels = [
  [null, <><h3>Weekly product sync</h3><p className="faint">Arjun, 12:04</p><p>The release moves to Friday. QA found two blockers in checkout.</p><Notes title="Noted"><li>Release moves to Friday</li><li>Two blockers in checkout</li></Notes></>],
  [0, <><p className="faint">Priya, 12:31</p><h3>How would you rate-limit the public API?</h3><p className="caret">Writing an answer</p></>],
  [1, <><p className="faint">How would you rate-limit the public API?</p><h3>A token bucket per API key, kept in Redis.</h3><Notes><li>Each key refills at a fixed rate, say 100 requests a minute.</li><li>With none left, return 429 with a Retry-After header.</li><li>Redis shares the counts across servers.</li></Notes></>],
  [null, <><h3>Weekly product sync</h3><Notes title="Decided"><li>Release moves to Friday</li><li>Token bucket per API key</li></Notes><Notes title="To do"><li>You: share the design by Monday</li><li>Neha: retest checkout on Thursday</li></Notes></>],
];

export function Meetings() {
  const [step, setStep] = useState(2);
  const [talking, panel] = panels[step];
  return (
    <Section id="meetings" name="Meetings" labelledBy="meetings-title">
      <div className="two">
        <div>
          <h2 id="meetings-title">Someone asks you.<br />You already have the answer.</h2>
          <p className="lede">Murmur sits in on Zoom, Teams and Meet without joining the call. It writes down what’s said, and drafts an answer when a question comes your way.</p>
          <div className="steps">
            {meetingSteps.map(([title, text], i) => (
              // The line over the step that's on fills up, and then the next one's turn comes.
              <button key={title} type="button" className={i === step ? "on" : ""} aria-pressed={i === step} onClick={() => setStep(i)}
                onAnimationEnd={() => setStep((s) => (s + 1) % panels.length)}>{title}<span>{text}</span></button>
            ))}
          </div>
        </div>
        <div className="mac call">
          <div className="mac-lid"><div className="mac-screen">
            <div className="faces">{["Priya", "You"].map((name, i) => <div key={name} className={talking === i ? "talking" : ""}><Face /><span>{name}</span></div>)}</div>
            <div className="panel">{panel}</div>
          </div></div>
          <div className="mac-base" />
          <p className="small">The dashed panel is Murmur. It’s left out of shared screens and recordings. Tell the people you meet that you’re taking notes; in many places the law asks you to.</p>
        </div>
      </div>
      <dl className="facts">{meetingFacts.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
    </Section>
  );
}

const Slashed = ({ children }) => children.flatMap((child, i) => (i ? [<i key={`s${i}`} aria-hidden="true">/</i>, " ", child] : [child]));

export function Memory() {
  const [asked, setAsked] = useState(1);
  const [, answer, sources] = memoryExamples[asked];
  return (
    <Section id="memory" name="Memory" labelledBy="memory-title">
      <div className="two">
        <div>
          <h2 id="memory-title">It remembers what you promised.</h2>
          <p className="lede">People, promises and plans, picked up from the apps you turn on. It’s one file on your Mac, and you can delete any line of it. Ask it something:</p>
          <div className="chips">{memoryExamples.map(([question], i) => <button key={question} type="button" aria-pressed={i === asked} onClick={() => setAsked(i)}>{question}</button>)}</div>
        </div>
        <div className="recalled" aria-live="polite">
          <p>{answer}</p>
          <ul>{sources.map(([where, date]) => <li key={where}>{where}<span>{date}</span></li>)}</ul>
        </div>
      </div>
      <div className="apps">
        <p className="lede">Your AI tools can ask it too, so they start out knowing your work.</p>
        <p className="slashed"><Slashed>{memoryApps.map((name) => <span key={name}>{name}</span>)}</Slashed></p>
        <p className="small">Murmur adds itself to the ones on your Mac and backs up their settings first. They can read, never change. What a tool reads goes to the model it uses.</p>
      </div>
    </Section>
  );
}

export function Languages() {
  const [spoken, setSpoken] = useState(0);
  const [held, setHeld] = useState(false);
  useBeat(2800, () => { if (!held) setSpoken((i) => (i + 1) % languages.length); });
  const [, line, code, where] = languages[spoken];
  return (
    <Section id="languages" name="Languages" labelledBy="languages-title">
      <div className="two">
        <div>
          <h2 className="as-lede" id="languages-title">Talk the way you talk at home.</h2>
          <div className="slashed picks" onMouseLeave={() => setHeld(false)}>
            <Slashed>{languages.map(([name, , lang], i) => (
              <button key={name} type="button" lang={lang} className={i === spoken ? "on" : ""} aria-pressed={i === spoken}
                onMouseEnter={() => { setHeld(true); setSpoken(i); }} onClick={() => { setHeld(true); setSpoken(i); }}>{name}</button>
            ))}</Slashed>
          </div>
        </div>
        <div className="spoken"><p lang={code}>{line}</p><small>{where}</small></div>
      </div>
    </Section>
  );
}
