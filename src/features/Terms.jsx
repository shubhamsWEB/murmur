import { useRef, useState } from "react";
import Film from "../Film";
import { Apple, Terminal, Windows } from "../Icons";
import { Check, CopyLine, DownloadButton, github, Section, sitePath, SourceButton, StarButton } from "../Parts";
import { useSeen } from "../motion";
import { film, length } from "../launch";
import { comparedOn } from "../guides";
import { releasesUrl, repo } from "../release";
import { repoStats, sinceText } from "../repo";
import { models, parity, privacyLedger, questions, receipt, shortcuts } from "../content";

// The rest of what someone wants to know before they get it: the film, the price, privacy, the details, the source,
// how to install it, and every question.

export function FilmSection() {
  return (
    <Section id="film" name="The film" labelledBy="film-title">
      <div className="two low">
        <h2 id="film-title">A day with Murmur,<br />in {film.duration} seconds.</h2>
        <p className="lede">Typing, tidying, comparing, taking notes and reminding, with a small coral bird. It’s {length.spoken} long, with sound, and <a href={sitePath(film.path)}>has its own page, with chapters</a>.</p>
      </div>
      <div data-grow><Film /></div>
    </Section>
  );
}

const money = (n) => `$${n.toFixed(2)}`;

export function Price() {
  const ref = useRef(null);
  const seen = useSeen(ref);
  return (
    <Section id="free" name="Price" labelledBy="free-title">
      <div className="two top">
        <div>
          <h2 id="free-title">Three subscriptions, or one free app.</h2>
          <p className="lede">Voice typing, meeting notes and answers on a call are usually sold separately. Murmur does all three, with no trial, no tiers and no word limit.</p>
        </div>
        <div className={seen ? "" : "wait"} ref={ref}>
          <table className="bill">
            <tbody>{receipt.map(([what, who, price, path]) => <tr key={who}><th scope="row">{what}<small><a href={sitePath(path)}>{who}</a></small></th><td><s>{money(price)}</s></td></tr>)}</tbody>
            <tfoot><tr><th scope="row">Murmur</th><td>$0</td></tr></tfoot>
          </table>
          <p className="small">A month, from each company’s own site, {comparedOn}. Each also has a free plan with limits.</p>
        </div>
      </div>
    </Section>
  );
}

export function Privacy() {
  return (
    <section className="privacy" id="privacy" aria-labelledby="privacy-title">
      <div className="card">
        <div>
          <h2 id="privacy-title">Your voice stays on your computer.</h2>
          <p className="lede">The models that hear you and search your files run on your own machine. Something leaves only when you choose a cloud model.</p>
          <SourceButton light />
        </div>
        <div className="ledger">{privacyLedger.map(([title, lines]) => <div key={title}><h3>{title}</h3><ul>{lines.map((l) => <li key={l}>{l}</li>)}</ul></div>)}</div>
      </div>
    </section>
  );
}

const Keys = ({ keys }) => (keys ? <span className="keys">{keys.map((k, i) => <kbd key={`${k}${i}`}>{k}</kbd>)}</span> : <Check value={false} />);
const Table = ({ head, rows }) => (
  <table className="spec">
    <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
    <tbody>{rows.map(([first, ...rest]) => <tr key={first}><th scope="row">{first}</th>{rest.map((cell, i) => <td key={head[i + 1]}>{cell}</td>)}</tr>)}</tbody>
  </table>
);

export function Details() {
  const tabs = [
    ["shortcuts", "Shortcuts", <Table head={["What it does", "Mac", "Windows"]} rows={shortcuts.map(([what, mac, win]) => [what, <Keys keys={mac} />, <Keys keys={win} />])} />],
    ["models", "Models", <Table head={["Job", "Model", "Details"]} rows={models} />],
    ["computers", "Mac and Windows", <Table head={["Feature", "Mac", "Windows"]} rows={parity.map(([what, mac, win]) => [what, <Check value={mac} />, <Check value={win} />])} />],
  ];
  const [open, setOpen] = useState("shortcuts");
  const move = (event) => {
    const by = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!by) return;
    event.preventDefault();
    const next = tabs[(tabs.findIndex(([id]) => id === open) + by + tabs.length) % tabs.length][0];
    setOpen(next);
    document.getElementById(`tab-${next}`)?.focus();
  };
  return (
    <Section id="details" name="Details" labelledBy="details-title">
      <h2 id="details-title">For the curious.</h2>
      <div className="tabs" role="tablist" aria-label="Details" onKeyDown={move}>
        {tabs.map(([id, label]) => <button key={id} type="button" role="tab" id={`tab-${id}`} aria-controls={`panel-${id}`} aria-selected={open === id} tabIndex={open === id ? 0 : -1} onClick={() => setOpen(id)}>{label}</button>)}
      </div>
      {tabs.map(([id, , table]) => <div key={id} className="scroll" role="tabpanel" id={`panel-${id}`} aria-labelledby={`tab-${id}`} hidden={open !== id}>{table}</div>)}
    </Section>
  );
}

export function OpenSource({ releases }) {
  const numbers = [
    [repoStats.releases, sinceText ? `releases since ${sinceText}` : "releases"],
    [repoStats.commits, "commits"],
    [repoStats.mergedMonth, "changes merged in the last 30 days"],
    ["MIT", "licence"],
  ];
  return (
    <Section id="open-source" name="Open source" labelledBy="source-title">
      <div className="two low">
        <h2 id="source-title">Read every line of it.</h2>
        <div>
          <p className="lede">The Mac app is Swift, the Windows app is Rust, and they share one repository. <a href={`${github}#build-from-source`}>Build it yourself</a>, <a href={`${github}/issues`}>report a bug</a> or <a href={`${github}/blob/main/CONTRIBUTING.md`}>send a fix</a>.</p>
          <StarButton />
        </div>
      </div>
      <dl className="numbers">{numbers.map(([n, what]) => <div key={what}><dt>{what}</dt><dd>{typeof n === "number" ? n.toLocaleString("en-GB") : n}</dd></div>)}</dl>
      <ul className="releases">
        {releases.slice(0, 5).map(([version, date, text]) => <li key={version}><a href={`${releasesUrl}/tag/v${version}`}><b>{version}</b><time>{date}</time><span>{text}</span></a></li>)}
      </ul>
      <p className="small"><a href={releasesUrl}>Every release, with its notes and checksums</a></p>
    </Section>
  );
}

export function Install({ mac, windows, macSize, windowsSize, onWindows }) {
  const cards = [
    <div key="mac" className="get-mac"><Apple /><h3>Mac</h3><p>Apple silicon, macOS 14 or later. Signed and notarized by Apple.{macSize && ` ${macSize}.`}</p><DownloadButton os="mac" href={mac} /></div>,
    <div key="windows" className="get-windows"><Windows /><h3>Windows</h3><p>64-bit Windows 10 or 11. If SmartScreen warns, choose More info, then Run anyway.{windowsSize && ` ${windowsSize}.`}</p><DownloadButton os="windows" href={windows} light /></div>,
  ];
  return (
    <Section id="install" name="Install" labelledBy="install-title">
      <h2 id="install-title">Get Murmur.</h2>
      <div className="get-cards">
        {onWindows ? cards.reverse() : cards}
        <div className="get-line"><Terminal /><h3>One line</h3><p>Checks the download before it installs anything.</p>
          <CopyLine command="curl -fsSL https://usemurmur.org/install.sh | sh" label="Copy for Mac" />
          <CopyLine command="irm https://usemurmur.org/install.ps1 | iex" label="Copy for Windows" />
        </div>
      </div>
    </Section>
  );
}

export function Answers({ items, id = "questions-title", children }) {
  return (
    <div className="answers">
      <div><h2 id={id}>Questions</h2>{children}</div>
      <div>{items.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
    </div>
  );
}

export function Questions({ macSize, windowsSize }) {
  return (
    <Section id="questions" name="Questions" className="last" labelledBy="questions-title">
      <Answers items={questions(macSize, windowsSize)}><p className="small">Anything else? <a href={`https://github.com/${repo}/issues`}>Ask on GitHub</a>.</p></Answers>
    </Section>
  );
}
