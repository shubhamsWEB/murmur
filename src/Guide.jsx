import { Check, DownloadButton, Section, SiteFooter, SiteHeader, useOnWindows } from "./Parts";
import { Answers } from "./features/Terms";
import { downloadUrl, useWindowsRelease } from "./release";
import { usePageMotion } from "./motion";
import { models, parity } from "./content";

// One guide page (src/guides.js): a heading that says what the page is about, then its sections and questions, on the
// same paper as the home page.

const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** A table that keeps its columns' names on a phone, where each row becomes its own block. */
function Table({ head, rows }) {
  return (
    <table className="spec stacks">
      <thead><tr>{head.map((h, i) => <th key={h || i} scope="col">{h || <span className="sr-only">App</span>}</th>)}</tr></thead>
      <tbody>
        {rows.map(([name, ...cells]) => (
          <tr key={name} className={name === "Murmur" ? "is-murmur" : ""}><th scope="row">{name}</th>{cells.map((cell, i) => <td key={i} data-label={head[i + 1]}>{cell}</td>)}</tr>
        ))}
      </tbody>
    </table>
  );
}

function Part({ section }) {
  const id = slug(section.h2);
  return (
    <Section className="part" labelledBy={id}>
      <h2 id={id}>{section.h2}</h2>
      <div>
        {section.paragraphs && <div className="prose">{section.paragraphs.map((text) => <p key={text.slice(0, 40)}>{text}</p>)}</div>}
        {section.points && <dl className="points">{section.points.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>}
        {section.steps && <ol className="howto">{section.steps.map(([title, detail]) => <li key={title}><b>{title}</b><span>{detail}</span></li>)}</ol>}
        {section.examples && <ul className="lines">{section.examples.map(([line, where]) => <li key={line}><q>{line}</q><span>{where}</span></li>)}</ul>}
        {section.table && <><Table head={section.table.head} rows={section.table.rows} /><p className="small">{section.table.note}</p></>}
        {section.parity && <Table head={["Feature", "Mac", "Windows"]} rows={parity.map(([what, mac, win]) => [what, <Check value={mac} />, <Check value={win} />])} />}
        {section.models && <Table head={["Job", "Model", "Details"]} rows={models} />}
      </div>
    </Section>
  );
}

// A title's hyphenated words ("open-source") stay on one line.
const whole = (title) => title.split(/(\S+-\S+)/).map((part, i) => (i % 2 ? <span className="nowrap" key={i}>{part}</span> : part));

export default function Guide({ guide }) {
  const onWindows = useOnWindows();
  const windows = useWindowsRelease();
  usePageMotion();
  const windowsFirst = onWindows || guide.path === "/voice-typing-windows/";
  const base = import.meta.env.BASE_URL;
  const buttons = [<DownloadButton key="mac" os="mac" href={downloadUrl} light={windowsFirst} />, <DownloadButton key="windows" os="windows" href={windows.url} light={!windowsFirst} />];

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main">
        <section className="guide-top" aria-labelledby="guide-title">
          <nav className="crumbs" aria-label="Breadcrumb"><ol><li><a href={base}>Murmur</a></li><li><span aria-current="page">{guide.nav}</span></li></ol></nav>
          <h1 id="guide-title">{whole(`${guide.h1} ${guide.hi}`)}</h1>
          <div>
            <p className="lede">{guide.lede}</p>
            <div className="buttons">{windowsFirst ? buttons.reverse() : buttons}</div>
            <p className="small">{guide.kicker}. Macs need Apple silicon and macOS 14 or later; PCs, Windows 10 or 11.</p>
          </div>
        </section>
        {guide.sections.map((section) => <Part key={section.h2} section={section} />)}
        <Section className="last" labelledBy="questions-title">
          <Answers items={guide.faq}><p className="small"><a href={`${base}#install`}>How to install Murmur</a></p></Answers>
        </Section>
      </main>
      <SiteFooter current={guide.path} />
    </>
  );
}
