import { languages } from "../content";
import { usePlayed } from "../play/use";
import { LanguagesPlay, languagesStart } from "../play/languages";
import { Key, Starling } from "./Key";

// Languages: what a keyboard makes of Hinglish, Hindi or French, put right word by word as it's said.

export default function Languages() {
  const { state, el, stage, keyProps } = usePlayed((draw) => new LanguagesPlay(draw), languagesStart);
  const { at, right } = state;
  const now = languages[at], said = now.says.split(" "), guess = now.guess.split(" ");
  return (
    <section className="to-try paper" id="languages" aria-labelledby="languages-title" ref={el}>
      <div className="to-try-top">
        <h2 id="languages-title">Talk the way<br />you talk at home.</h2>
        <p>Hinglish and 25 European languages on your own computer. Hindi and 20 more Indian languages online.</p>
      </div>
      <div className="message" ref={stage}>
        <i className="edge" data-at="lid" />
        <b lang={now.lang} key={at}>{now.name}</b>
        <p className={`in-${now.lang}`}>
          {said.map((word, i) => {
            const done = i < right, same = word === guess[i];
            return <span key={`${at}-${i}-${done}`} data-at={`word${i}`} lang={done ? now.lang : undefined} className={done ? (same ? "right" : "right fixed") : same ? "" : "wrong"}>{done ? word : guess[i]}</span>;
          })}
        </p>
        <Starling />
      </div>
      <Key keyProps={keyProps} state={state} first="languages-hinglish" done="Written the way you say it" />
      <p className="sr-only" role="status">{right >= said.length ? `Written as you said it, in ${now.english}.` : ""}</p>
    </section>
  );
}
