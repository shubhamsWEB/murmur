import { useEffect, useState } from "react";
import { New, Section } from "../Parts";
import { parse, starting, when } from "../schedule";
import { scheduleExamples } from "../content";

// Reminders and schedules: a working example. Ask for one in your own words and it goes on the list.

// Before the page has a clock (the pre-rendered page, and the first render in the browser), the list says it roughly.
const roughly = [{ text: "Summarise my unread emails", repeat: "Once", rough: "Tomorrow, 8:00" }, { text: "Open my dashboard", repeat: "Every weekday", rough: "Weekdays, 9:00" }];

export default function Schedules() {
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
