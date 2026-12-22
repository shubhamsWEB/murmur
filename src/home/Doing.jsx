import { useEffect, useRef, useState } from "react";
import { Ringed } from "../Icons";
import { art, New, Section } from "../Parts";
import { goTo, useBeat, useSeen } from "../motion";
import { parse, starting, when } from "../schedule";
import { acts, live, scheduleExamples } from "../content";
import { Act, ActStack } from "./Acts";
import Orb, { OrbCaption } from "./Orb";

// What Murmur does for you: the seven things the key does, reminders and schedules, answers left on the screen, and
// Live mode.

/** The pinned list. `act` comes from the scroll (motion.js); on a phone it's a plain list, each with its picture. */
export function Seven({ act }) {
  return (
    <section className="seven" id="features" aria-labelledby="features-title">
      <div className="pin">
        <div>
          <h2 id="features-title">One key does seven things.<br />Hold it and say which.</h2>
          <ul>
            {acts.map((a, i) => (
              <li key={a.id} className={i === act ? "on" : ""}>
                <button type="button" onClick={(event) => goTo(event.currentTarget.closest(".seven"), (i + 0.5) / acts.length)}>{a.name}</button>
                <div className="about"><p>{a.text}</p></div>
                <div className="framed" aria-hidden="true"><Act id={a.id} /></div>
              </li>
            ))}
          </ul>
        </div>
        <div className="stage" aria-hidden="true">
          <img src={art("sky-day")} alt="" loading="lazy" decoding="async" /><img src={art("near-day")} alt="" loading="lazy" decoding="async" />
          <div className="window"><p className="window-top"><i /><i /><i /><span>{acts[act].app}</span></p><div className="window-in"><ActStack showing={act} /></div></div>
        </div>
      </div>
    </section>
  );
}

// Before the page has a clock (the pre-rendered page, and the first render in the browser), the list says it roughly.
const roughly = [{ text: "Summarise my unread emails", repeat: "Once", rough: "Tomorrow, 8:00" }, { text: "Open my dashboard", repeat: "Every weekday", rough: "Weekdays, 9:00" }];

export function Schedules() {
  const [jobs, setJobs] = useState(roughly);
  const [today, setToday] = useState("");
  const [draft, setDraft] = useState("");
  const [newest, setNewest] = useState(null);
  const [heard, setHeard] = useState("");
  useEffect(() => {
    setJobs(starting());
    setToday(new Date().toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }));
  }, []);
  const set = (request) => {
    const job = parse(request);
    if (!job) {
      setHeard("Say when, such as “in 20 minutes”, “at 6 pm” or “every weekday at 9”.");
      return;
    }
    setJobs((list) => [...list.filter((j) => j.text !== job.text), job].sort((a, b) => a.due - b.due).slice(0, 7));
    setNewest(job.text);
    setHeard(`Set for ${when(job.due).replace(/^T/, "t")}.`);
    setDraft("");
  };
  return (
    <Section id="reminders" name="Reminders and schedules" labelledBy="reminders-title">
      <div className="two">
        <div>
          <h2 id="reminders-title">Say it now.<br />It happens later.</h2>
          <p className="lede">Ask for a reminder, or give Murmur a job to do at a time, once or every weekday. When it’s due, it does the job as if you’d just asked. <New in="1.11">, on the Mac</New></p>
          <div className="chips">{scheduleExamples.map((example) => <button key={example} type="button" onClick={() => set(example)}>{example}</button>)}</div>
          <form className="ask" onSubmit={(event) => { event.preventDefault(); set(draft); }}>
            <label className="sr-only" htmlFor="ask-reminder">Your own reminder or task</label>
            <input id="ask-reminder" autoComplete="off" placeholder="Remind me at 6 pm to call Mom" value={draft} onChange={(event) => setDraft(event.target.value)} />
            <button type="submit">Set it</button>
          </form>
          <p className="heard" role="status">{heard}</p>
        </div>
        <div className="plan">
          <p className="plan-top">Coming up<span>{today}</span></p>
          <ul>{jobs.map((job) => (
            <li key={job.text + (job.due ? job.due.getTime() : "")} className={job.text === newest ? "in" : ""}>
              <time>{job.rough ?? when(job.due)}</time><b>{job.text}</b><small>{job.repeat}</small>
            </li>
          ))}</ul>
          <p className="small">Kept on your Mac. If it was asleep or off when something was due, Murmur tells you what it missed. Try it: this list is a working example.</p>
        </div>
      </div>
    </Section>
  );
}

const flats = [
  { name: "Flat in Koramangala", title: "2 bed, third floor", rows: [["Rent", <Ringed key="r">₹38,000</Ringed>], ["Size", "1,150 sq ft"], ["Metro", "14 min walk"], ["Parking", "One car"]] },
  { name: "Flat in HSR Layout", title: "2 bed, first floor", rows: [["Rent", "₹34,500"], ["Size", "1,090 sq ft"], ["Metro", <Ringed key="m">31 min walk</Ringed>], ["Parking", "One car"]] },
];

export function OnScreen() {
  const ref = useRef(null);
  const seen = useSeen(ref);
  return (
    <Section id="on-screen" name="Finished on your screen" labelledBy="on-screen-title">
      <div className="two low">
        <h2 id="on-screen-title">It leaves the answer where you can see it.</h2>
        <p className="lede">Ask Murmur to compare two things and it puts them side by side, marks what differs, and sums it up. Then say “now the same for the one in Indiranagar” and it carries on. <New in="1.11" /></p>
      </div>
      <div className={seen ? "" : "wait"} ref={ref}>
        <div className="browsers">
          {flats.map((flat, i) => (
            <div key={flat.name} className="browser">
              <p className="browser-top"><i /><i /><i /><span>{flat.name}</span></p>
              <div className={`view view-${i}`} />
              <div className="browser-in"><h3>{flat.title}</h3><ul>{flat.rows.map(([k, v]) => <li key={k}><span>{k}</span>{v}</li>)}</ul></div>
            </div>
          ))}
        </div>
        <div className="sum">
          <p>HSR saves ₹3,500 a month. Koramangala saves you about 17 minutes on foot each way.</p>
          <table className="figures">
            <thead><tr><td /><th scope="col">Koramangala</th><th scope="col">HSR Layout</th></tr></thead>
            <tbody><tr><th scope="row">Rent</th><td>₹38,000</td><td><b>₹34,500</b></td></tr><tr><th scope="row">Metro</th><td><b>14 min</b></td><td>31 min</td></tr></tbody>
          </table>
        </div>
      </div>
      <p className="small">Made-up flats. The other examples on this page use made-up names too.</p>
    </Section>
  );
}

export function Live() {
  const [now, setNow] = useState(0);
  const [held, setHeld] = useState(false);
  useBeat(3200, () => { if (!held) setNow((i) => (i + 1) % live.length); });
  const state = live[now];
  return (
    <Section id="live" name="Live mode" className="live" labelledBy="live-title">
      <div className="two">
        <div>
          <h2 id="live-title">Keep talking while it works.</h2>
          <p className="lede">Turn on Live and you don’t hold anything. Say one thing after another, change your mind halfway, and the orb at the top of your screen shows where Murmur is.</p>
          <ul className="states" onMouseLeave={() => setHeld(false)}>
            {live.map((s, i) => (
              <li key={s.name} className={`${i === now ? "on " : ""}tone-${s.tone || "usual"}`}>
                <button type="button" aria-pressed={i === now} onMouseEnter={() => { setHeld(true); setNow(i); }} onFocus={() => setNow(i)} onClick={() => setNow(i)}><i /><b>{s.name}</b><span>{s.text}</span></button>
              </li>
            ))}
          </ul>
        </div>
        <div className="desk" role="img" aria-label={`Murmur’s orb at the top of the screen. ${state.name}: ${state.ask || state.caption}`}>
          <img src={art("sky-dusk")} alt="" loading="lazy" decoding="async" />
          <Orb key={state.name} look={state.look} tone={state.tone} />
          <div className="desk-says"><OrbCaption state={state} /></div>
          <div className="desk-app">
            <p className="browser-top"><i /><i /><i /><span>Sign-ups by week</span></p>
            <div className="bars"><i /><i /><i /><i className="hit"><em /></i><i /><i /></div>
          </div>
          <p className="desk-answer">Week four dipped because sign-ups were closed for two days.</p>
        </div>
      </div>
      <p className="small">Answers open right beside the thing you asked about. Passwords, codes and card numbers are hidden before anything is shown. On the Mac, with your own key or Murmur Cloud.</p>
    </Section>
  );
}
