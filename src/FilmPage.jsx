import { useEffect, useState } from "react";
import Film from "./Film";
import { DownloadButton, Section, SiteFooter, SiteHeader, sitePath, useOnWindows } from "./Parts";
import { downloadUrl, useWindowsRelease } from "./release";
import { usePageMotion } from "./motion";
import { chapters, clock, film, length } from "./launch";
import { guides } from "./guides";

// The launch film's own page: the film first, as the page's main content, so search engines index it as a video,
// then its chapters (each one starts the film there) and the way to get Murmur.
export default function FilmPage() {
  const onWindows = useOnWindows();
  const windows = useWindowsRelease();
  usePageMotion();
  const [startAt, setStartAt] = useState(0);
  const [request, setRequest] = useState(null);
  // ?t=13 in the address (a search result's chapter link) starts the film there when it's played.
  useEffect(() => {
    const t = Number(new URLSearchParams(window.location.search).get("t"));
    if (t > 0 && t < film.duration) setStartAt(t);
  }, []);
  const base = import.meta.env.BASE_URL;
  const buttons = [<DownloadButton key="mac" os="mac" href={downloadUrl} light={onWindows} />, <DownloadButton key="windows" os="windows" href={windows.url} light={!onWindows} />];
  const start = (at) => {
    setRequest({ t: at, at: Date.now() });
    document.getElementById("the-film")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main">
        <section className="guide-top film-top" aria-labelledby="film-title">
          <nav className="crumbs" aria-label="Breadcrumb"><ol><li><a href={base}>Murmur</a></li><li><span aria-current="page">The film</span></li></ol></nav>
          <h1 id="film-title">Everything you can say, in {film.duration} seconds</h1>
          <section id="the-film" aria-label={`The film, ${length.spoken}`}>
            <Film asVideo startAt={startAt} request={request} />
            {film.youtube && <p className="small"><a href={film.youtube}>Watch it on YouTube</a></p>}
          </section>
          <p className="lede">Murmur is a free, open-source voice assistant for Mac and Windows. In the film, a small coral bird shows you round. Hold a key and talk: it types in any app and tidies what you said. It writes your replies, compares two things side by side, keeps your reminders, and takes notes in your meetings without showing in the screen share. It’s free, and by default your voice stays on your computer.</p>
        </section>

        <Section className="part" labelledBy="chapters-title">
          <div><h2 id="chapters-title">What’s in it</h2><p className="small">Pick one to start the film there.</p></div>
          <ol className="chapters">
            {chapters.map(([from, , title, what]) => (
              <li key={from}><button type="button" onClick={() => start(from)} aria-label={`Play from ${clock(from)}: ${title}`}><time>{clock(from)}</time><b>{title}</b><span>{what}</span></button></li>
            ))}
          </ol>
        </Section>

        <Section className="part last" labelledBy="get-title">
          <h2 id="get-title">Try it yourself</h2>
          <div>
            <p className="lede">It’s free, and you don’t need an account. For Macs with Apple silicon on macOS 14 or later, and 64-bit Windows 10 and 11.</p>
            <div className="buttons">{onWindows ? buttons.reverse() : buttons}</div>
            <ul className="more">{guides.map((g) => <li key={g.path}><a href={sitePath(g.path)}>{g.nav}</a></li>)}</ul>
          </div>
        </Section>
      </main>
      <SiteFooter current="/film/" />
    </>
  );
}
