import { Ringed } from "../Icons";
import { Painted, Torn } from "../Parts";
import { usePlayed } from "../play/use";
import { LivePlay, liveStart } from "../play/live";
import { HsrLayout, Indiranagar, Koramangala } from "./drawings";
import { Key, Starling } from "./Key";

// Live mode, over the marsh by day: one thing is asked for, then the next while it's still on the first.

const flats = [
  ["Koramangala", Koramangala, "₹38,000", "14 min walk"],
  ["HSR Layout", HsrLayout, "₹34,500", "31 min walk"],
  ["Indiranagar", Indiranagar, "₹41,000", "6 min walk"],
];
/** What it marks: the dearer rents and the longer walk. */
const marked = { 0: "rent", 1: "walk", 2: "rent" };

function Flat({ i, flat: [area, Picture, rent, walk] }) {
  const ring = (what, text) => (marked[i] === what ? <Ringed>{text}</Ringed> : <span>{text}</span>);
  return (
    <div className={`flat flat${i}`}>
      <div className="view"><Picture /></div>
      <h3>{area}</h3>
      <dl><div><dt>Rent</dt><dd>{ring("rent", rent)}</dd></div><div><dt>Metro</dt><dd>{ring("walk", walk)}</dd></div></dl>
    </div>
  );
}

export default function Live() {
  const { state, el, stage, keyProps } = usePlayed((draw) => new LivePlay(draw), liveStart);
  const { flats: standing, ringed, over } = state;
  return (
    <section className="on-marsh to-try" id="live" aria-labelledby="live-title" ref={el}>
      <div className="world" aria-hidden="true"><Painted name="day" kind="sky" /></div>
      <Torn seed={5} />
      <div className="to-try-top">
        <h2 id="live-title">Keep talking<br />while it works.</h2>
        <p>Turn on Live and say one thing, then the next. You don’t have to wait for it. On the Mac.</p>
      </div>
      <div className="flats-stage" ref={stage}>
        <div className={`flats ${standing} ${ringed ? "" : "wait"}`}>{flats.map((flat, i) => <Flat key={flat[0]} i={i} flat={flat} />)}</div>
        <i className="spot apart" data-at="apart" /><i className="spot two1" data-at="two1" /><i className="spot three2" data-at="three2" />
        <Starling />
      </div>
      <Key keyProps={keyProps} state={state} first="live-you" done="Both done, and you never had to wait" />
      <Torn seed={8} up />
      <p className="sr-only" role="status">{over ? "Three flats, side by side, with what differs marked." : ""}</p>
    </section>
  );
}
