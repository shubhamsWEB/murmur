import { Face, Ringed } from "../Icons";
import { Layer, New, Torn } from "../Parts";
import { goTo, hourShare } from "../motion";
import { day } from "../content";

// A day with Murmur: the paper tears open on the marsh, and scrolling passes the hours, from dawn to night. Each has a
// card with what's said and what comes of it. `hour` (-1 before the first) comes from the scroll, in motion.js.

const Note = ({ title, right, className = "", children }) => (
  <div className={`note ${className}`}>{title && <p className="note-top">{title}<span>{right}</span></p>}{children}</div>
);

const pictures = [
  <>
    <Note title="Scheduled" right="now">Open my dashboard</Note>
    <Note title="Orders this week" right="Dashboard">
      <svg className="trend" viewBox="0 0 308 90" aria-hidden="true"><path d="M2 74 45 60 90 66 135 40 180 46 225 22 298 12" /><circle cx="298" cy="12" r="5" /></svg>
    </Note>
  </>,
  <>
    <Note title="Arjun" right="Slack">Can we do the site visit tomorrow?</Note>
    <Note className="mine"><span className="caret">Tomorrow works, any time after 5. Shall we meet there?</span></Note>
    <p className="small">Waiting for you to send it</p>
  </>,
  <>
    <div className="pair">
      <Note title="Koramangala"><ul><li><Ringed>₹38,000</Ringed></li><li>14 min to metro</li></ul></Note>
      <Note title="HSR Layout"><ul><li>₹34,500</li><li><Ringed>31 min</Ringed> to metro</li></ul></Note>
    </div>
    <Note>HSR is ₹3,500 cheaper. Koramangala is 17 minutes closer.</Note>
  </>,
  <>
    <Note>
      <table className="figures">
        <thead><tr><td /><th scope="col">Koramangala</th><th scope="col">HSR</th><th scope="col">Indiranagar</th></tr></thead>
        <tbody>
          <tr><th scope="row">Rent</th><td>₹38,000</td><td><b>₹34,500</b></td><td>₹41,000</td></tr>
          <tr><th scope="row">Metro</th><td>14 min</td><td>31 min</td><td><b>6 min</b></td></tr>
        </tbody>
      </table>
    </Note>
    <p className="small">Added to the table you already had</p>
  </>,
  <>
    <Note title="Priya" right="12:31">Before we go on, how would you rate-limit the public API?</Note>
    <Note className="hidden-note"><b>A token bucket per API key, kept in Redis.</b><br />Each key refills at a fixed rate, say 100 requests a minute.</Note>
  </>,
  <>
    <Note title="Set for 18:00" right="Reminder">Leave for the station</Note>
    <Note title="Also coming up" right="Tomorrow, 9:00">Open my dashboard</Note>
  </>,
  <Note className="ringing"><Face /><p>Papa</p><p className="small">Calling on WhatsApp</p></Note>,
  <Note title="Tuesday"><ul><li>Three hours on the payments release</li><li>Weekly product sync, 31 minutes</li><li>Replied to Arjun about the site visit</li><li>Still open: the Q3 deck for Priya, by Friday</li></ul></Note>,
];

export default function Day({ hour }) {
  return (
    <section className="day" id="day" aria-labelledby="day-title">
      <div className="pin">
        {/* Moving, the marsh is painted on the canvas (marsh.js); these stand in when nothing moves. */}
        <div className="world" aria-hidden="true"><Layer name="sky-day" kind="sky" /><Layer name="far-day" kind="far" /><Layer name="near-day" kind="near" /><Layer name="reeds-day" kind="reeds" /></div>
        <canvas id="sky-flock" aria-hidden="true" />

        <div className="sheet above"><Torn seed={3} /><h2 id="day-title">Here’s a day with it.</h2></div>
        <div className="sheet below"><Torn seed={8} up /><p className="lede">Eight things people hand to Murmur between breakfast and bed. Keep scrolling to pass the hours.</p></div>

        {day.map(([time, said, does, version], i) => (
          <article key={time} className={`stop${i === hour ? " on" : i < hour ? " past" : ""}`}>
            <div className="stop-say">
              <h3>{time}</h3>
              <p className="stop-said">{said}</p>
              <p>{does}</p>
              {version && <p><New in={version} /></p>}
            </div>
            <div className="stop-shows">{pictures[i]}</div>
          </article>
        ))}

        <div className="hours" role="group" aria-label="Hours of the day">
          {day.map(([time], i) => (
            <button key={time} type="button" className={i === hour ? "on" : ""} aria-current={i === hour ? "true" : undefined}
              aria-label={`Go to ${time}`} onClick={(event) => goTo(event.currentTarget.closest(".day"), hourShare(i))}>{time}</button>
          ))}
        </div>
      </div>
    </section>
  );
}
