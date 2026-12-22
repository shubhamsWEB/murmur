import { Bird } from "../Bird";
import { acts } from "../content";

// What the key does, as small working pictures: on the Mac in the hero, and in the pinned list. In the order of `acts`.

const Top = ({ children, right }) => <p className="act-top">{children}<span>{right}</span></p>;
const Row = ({ name, what, right }) => <p className="act-row"><span><b>{name}</b>{what}</span><span>{right}</span></p>;

const pictures = {
  write: (
    <>
      <Top right="6 people">Design team</Top>
      <p><b>Arjun</b> We’re all here, shall we begin?</p>
      <p><b>Neha</b> Waiting for one more.</p>
      <p className="act-box caret">Running ten minutes late, start without me.</p>
    </>
  ),
  reply: (
    <>
      <Top right="Arjun">Site visit</Top>
      <p>Could you come by tomorrow to look at the space? Any time works for us.</p>
      <p className="act-box caret">Tomorrow works, any time after 5. Could you send me the address? See you there.</p>
    </>
  ),
  ask: (
    <>
      <Top right="Priya">The Q3 deck</Top>
      <p>Hi, two things before the review. <mark>Please add the new pricing slide</mark>, and send me the deck <mark>by Friday, 4 pm</mark> so I can share it with finance.</p>
      <p className="act-answer low">Priya needs the Q3 deck with the new pricing slide.<small>Due Friday at 4 pm</small></p>
    </>
  ),
  do: (
    <>
      <Top right="WhatsApp">Arjun</Top>
      <p className="tick">Found Resume 2026.pdf</p>
      <p className="tick">Opened your chat with Arjun</p>
      <p className="tick">Attached the file</p>
      <div className="act-answer low">Send “Resume 2026.pdf” to Arjun?<p className="act-buttons"><span>Send</span><span>Cancel</span></p></div>
    </>
  ),
  find: (
    <>
      <Top right="3 matches">My cat on the blue sofa</Top>
      <Row name="IMG_2041.HEIC" what="A cat asleep on a blue sofa" right="Photo" />
      <Row name="IMG_3877.HEIC" what="Cat on a cushion, evening light" right="Photo" />
      <Row name="Sofa invoice.pdf" what="“3-seater, colour: Blue Lagoon”" right="Page 1" />
    </>
  ),
  meet: (
    <>
      <Top right="12:34">Weekly product sync</Top>
      <p className="faint">Priya: How would you rate-limit the public API?</p>
      <p className="act-answer">A token bucket per API key, kept in Redis.<small>Each key refills at a fixed rate, say 100 requests a minute. Past that, return 429.</small></p>
      <p className="tick low">Noted: release moves to Friday</p>
    </>
  ),
  remember: (
    <>
      <Top right="Memory">When’s my flight?</Top>
      <p className="act-big">Sunday at 10:15, from Terminal 1.</p>
      <p>Check-in closes at 09:15.</p>
      <p className="act-row low"><span><b>Source</b></span><span>Booking email, 14 December</span></p>
    </>
  ),
};

/** One picture, on its own. */
export const Act = ({ id }) => <div className="act on">{pictures[id]}</div>;

/** All seven in one place, the one at `showing` in front, each with Murmur's pill. */
export function ActStack({ showing }) {
  return acts.map((act, i) => (
    <div key={act.id} className={`act${i === showing ? " on" : ""}`} aria-hidden={i !== showing}>
      {pictures[act.id]}
      <span className="pill"><Bird />{act.pill}</span>
    </div>
  ));
}
