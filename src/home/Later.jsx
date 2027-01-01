import { laterLine } from "../content";
import { useToday } from "../play/day";
import { hang, LaterPlay, laterStart, places } from "../play/later";
import { usePlayed } from "../play/use";
import { Key, Starling } from "./Key";

// A reminder: time as a wire across the page, with your note pegged on it.

const at = (along) => ({ left: `${along * 100}%`, top: `${hang(along).toFixed(1)}px` });
/** The wire, as a path across a box 1000 wide. */
const line = `M${Array.from({ length: 41 }, (_, i) => { const a = -0.01 + (1.02 * i) / 40; return `${(a * 1000).toFixed(1)} ${hang(a).toFixed(2)}`; }).join("L")}`;
const Wire = ({ className }) => <svg className={className} viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true"><path d={line} /></svg>;

const Peg = () => (
  <svg className="peg" viewBox="0 0 16 34" aria-hidden="true"><g fill="none" stroke="#171614" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1.5 2.5h5.2v29l-3.2-2.6-2-7ZM14.5 2.5H9.3v29l3.2-2.6 2-7Z" fill="#f0cf94" /><path d="M2.5 13.5h11" strokeWidth="2.4" /></g></svg>
);

export default function Later() {
  const { keeper } = useToday();
  const { state, el, stage, keyProps } = usePlayed("later", (show) => Object.assign(new LaterPlay(show), { keeper }), laterStart);
  const { pinned, taken, away } = state;
  return (
    <section className="to-try paper" id="later" aria-labelledby="later-title" ref={el}>
      <div className="to-try-top">
        <h2 id="later-title">Say it now.<br />It happens later.</h2>
        <p>The starling keeps the note, and brings it to you when it’s time. On the Mac for now.</p>
      </div>
      <div className={`time ${away ? "away" : ""}`} ref={stage}>
        <div className="wire">
          <Wire /><Wire className="burnt" />
          <i className="spark" style={at(places.now)} />
          <p className="now" style={at(places.now)}>Now</p>
          <div className="pegged" style={at(places.due)}><p>In 20 minutes</p><Peg />{pinned && !taken && <div className="pinned">Leave for the station</div>}</div>
        </div>
        <div className="on-wire"><Starling load={<i className="slip"><i /><i /><i /></i>} /></div>
      </div>
      <Key keyProps={keyProps} says={laterLine} state={state} doing={taken ? "On its way to you" : "Pegging it up"} done={pinned && !state.busy ? "Kept. Carry on, it will find you" : ""} />
      <p className="sr-only" role="status">{pinned && !taken ? "Kept. It will find you in twenty seconds, wherever you are on this page." : ""}</p>
    </section>
  );
}
