import { hearing } from "../content";

// How speech becomes text: a flock of starlings takes the shape of a voice and lands as a typed line (flocks.js draws it,
// motion.js moves it with the scroll).
export default function Hearing() {
  return (
    <div className="flight">
      <div className="flock"><canvas id="voice-flock" role="img" aria-label="Specks on the paper rise as a flock of starlings, take the shape of a voice saying “um, let’s meet at 5, no, 6”, and land as the typed words: Let’s meet at 6." /></div>
      <section className="voice" id="voice" data-step="0" aria-labelledby="voice-title">
        <div className="pin">
          <p className="side" aria-hidden="true">How it hears you</p>
          <h2 id="voice-title">You think in a flock.<br />It lands in a line.</h2>
          <ol className="captions">
            {hearing.map(([text, small], i) => <li key={text}><b>({"ABCD"[i]})</b>{text}{small && <small>{small}</small>}</li>)}
          </ol>
        </div>
      </section>
    </div>
  );
}
