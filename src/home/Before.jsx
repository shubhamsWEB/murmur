import { beforeYouAsk } from "../content";
import { features, sitePath } from "../Parts";

/** The few things people ask before they get it. The rest is on the features page. */
export default function Before() {
  return (
    <section className="before" id="questions" aria-labelledby="questions-title">
      <h2 id="questions-title">Before you ask</h2>
      <div>{beforeYouAsk.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      <p><a href={sitePath(features)}>Everything Murmur does</a>, in words.</p>
    </section>
  );
}
