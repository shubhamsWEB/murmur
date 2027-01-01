import { DownloadButton, features, Section, SiteFooter, SiteHeader, useOnWindows } from "./Parts";
import { downloadUrl, useRelease, useWindowsRelease } from "./release";
import { useRecentReleases } from "./releases";
import { usePageMotion } from "./motion";
import { live, moments } from "./content";
import Hearing from "./features/Hearing";
import Schedules from "./features/Schedules";
import Speaking from "./features/Speaking";
import { Meetings, Memory } from "./features/Knowing";
import { Details, FilmSection, Install, OpenSource, Price, Privacy, Questions } from "./features/Terms";

// Everything Murmur does, in words: what the home page shows by letting you play it, and all it leaves out.

const contents = [["#seven", "What the key does"], ["#voice", "How it hears you"], ["#reminders", "Reminders"], ["#speaks", "Spoken answers"], ["#live", "Live mode"], ["#meetings", "Meetings"], ["#memory", "Memory"], ["#free", "Price"], ["#privacy", "Privacy"], ["#details", "Models and shortcuts"], ["#open-source", "Releases"], ["#install", "Install"], ["#questions", "Questions"]];

function Seven() {
  return (
    <Section id="seven" name="What the key does" labelledBy="seven-title">
      <h2 id="seven-title">One key, seven things.</h2>
      <dl className="facts in-words">{moments.map((m) => <div key={m.id}><dt>{m.name}</dt><dd>{m.about}{m.says && !m.tap && <q>{m.says}</q>}</dd></div>)}</dl>
    </Section>
  );
}

function Live() {
  return (
    <Section id="live" name="Live mode" labelledBy="live-title">
      <div className="two low">
        <h2 id="live-title">What the bird is telling you.</h2>
        <p className="lede">Turn on Live and you don’t hold anything. Say one thing after another, change your mind halfway, and the bird at the top of your screen shows where Murmur is. On the Mac, with your own key or Murmur Cloud.</p>
      </div>
      <dl className="facts in-words">{live.map((s) => <div key={s.name} className={`tone-${s.tone || "usual"}`}><dt><i className="dot" />{s.name}</dt><dd>{s.text}</dd></div>)}</dl>
      <p className="small">Answers open right beside the thing you asked about. Passwords, codes and card numbers are hidden before anything is shown.</p>
    </Section>
  );
}

export default function Features() {
  const { sizeText: macSize } = useRelease();
  const windows = useWindowsRelease();
  const onWindows = useOnWindows();
  const releases = useRecentReleases();
  usePageMotion();
  const downloads = { mac: downloadUrl, windows: windows.url, macSize, windowsSize: windows.sizeText, onWindows };
  const buttons = [<DownloadButton key="mac" os="mac" href={downloadUrl} light={onWindows} />, <DownloadButton key="windows" os="windows" href={windows.url} light={!onWindows} />];

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main">
        <section className="guide-top" aria-labelledby="features-title">
          <nav className="crumbs" aria-label="Breadcrumb"><ol><li><a href={import.meta.env.BASE_URL}>Murmur</a></li><li><span aria-current="page">Everything it does</span></li></ol></nav>
          <h1 id="features-title">Everything Murmur does</h1>
          <div>
            <p className="lede">A free, open-source voice assistant for Mac and Windows. Hold a key and talk, and it types, answers, finds and does, with its speech models on your own computer. The home page lets you try it; this page says all of it.</p>
            <div className="buttons">{onWindows ? buttons.reverse() : buttons}</div>
            <nav className="contents" aria-label="On this page"><ul>{contents.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}</ul></nav>
          </div>
        </section>
        <Seven />
        <Hearing />
        <Schedules />
        <Speaking />
        <Live />
        <Meetings />
        <Memory />
        <FilmSection />
        <Price />
        <Privacy />
        <Details />
        <OpenSource releases={releases} />
        <Install {...downloads} />
        <Questions macSize={macSize} windowsSize={windows.sizeText} />
      </main>
      <SiteFooter current={features} />
    </>
  );
}
