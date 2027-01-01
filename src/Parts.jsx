import { useEffect, useState } from "react";
import { Bird } from "./Bird";
import { Down, Out, Star } from "./Icons";
import { isOut, onPhone, onWindows } from "./release";
import { count, useStars } from "./repo";
import { github, links } from "./content";
import { guides } from "./guides";

// The pieces every page shares: the bar at the top, the footer, the buttons, the torn paper and the marsh.

export { github };
// The startup programme Murmur was accepted into (December 2026), named in the footer.
export const sarvamProgram = "https://www.sarvam.ai/startup-program";
/** The page with all of it in words (Features.jsx). */
export const features = "/features/";
const base = import.meta.env.BASE_URL;
// An address on this site, from a path like "/voice-typing-mac/".
export const sitePath = (path) => `${base}${path.replace(/^\//, "")}`;
export const art = (name) => `${base}art/${name}.webp`;

/** The main button: words, then its icon in a square. `light`: for dark ground. */
export function Go({ href, light = false, icon = <Down />, children, ...props }) {
  return <a className={`go${light ? " light" : ""}`} href={href} {...props}>{children}<i>{icon}</i></a>;
}

export function DownloadButton({ os = "mac", href, light = false }) {
  return <Go href={href} light={light} download>{os === "mac" ? "Download for Mac" : "Download for Windows"}</Go>;
}

// Whether the visitor is on Windows, so the main button offers the right download. Decided after the page has
// loaded, so the pre-rendered page and the first render in the browser are the same.
export function useOnWindows() {
  const [windows, setWindows] = useState(false);
  useEffect(() => { setWindows(onWindows()); }, []);
  return windows;
}

/** Sends this page to the visitor's own computer: whatever their phone shares with, or a mail to themselves. */
function SendIt({ light }) {
  const address = "https://usemurmur.org/";
  const share = (event) => {
    if (!navigator.share) return;
    event.preventDefault();
    navigator.share({ title: "Murmur for Mac and Windows", url: address }).catch(() => {});
  };
  return <Go href={`mailto:?subject=${encodeURIComponent("Murmur, to try on my computer")}&body=${encodeURIComponent(address)}`} light={light} icon={<Out />} onClick={share}>Send it to your computer</Go>;
}

/** Getting Murmur: the download for the computer you're on, and the other one beside it. A phone can't run it, so there
 * it offers to send the page to your computer. */
export function GetIt({ mac, windows, onWindows: first, light }) {
  const [phone, setPhone] = useState(false);
  useEffect(() => { setPhone(onPhone()); }, []);
  if (phone) return <SendIt light={light} />;
  return (
    <>
      <DownloadButton os={first ? "windows" : "mac"} href={first ? windows : mac} light={light} />
      <a className="quiet" href={first ? mac : windows} download>{first ? "Or for Mac" : "Or for Windows"}</a>
    </>
  );
}

/** The version something came with, where it's shown: "New in 1.11", or "Coming in 1.11" until that's out. */
export const New = ({ in: version, children }) => <span className="new">{isOut(version) ? "New" : "Coming"} in {version}{children}</span>;

/** A section on the paper: a hairline that draws itself across the top, and its name up the side. */
export function Section({ id, name, className = "", labelledBy, children }) {
  return (
    <section className={`sec ${className}`} id={id} aria-labelledby={labelledBy}>
      {name && <p className="side" aria-hidden="true">{name}</p>}
      {children}
    </section>
  );
}

/** Yes, not yet, or a short note, for the Mac and Windows tables. */
export function Check({ value }) {
  if (value === true) return "Yes";
  if (value === false) return <span className="no">Not yet</span>;
  return value;
}

export function StarButton({ light = false }) {
  const stars = useStars();
  return (
    <Go href={github} light={light} icon={<Star />} aria-label={`Star Murmur on GitHub${stars ? `, ${stars} ${stars === 1 ? "star" : "stars"}` : ""}`}>
      Star on GitHub{stars ? <span className="count">{count(stars)}</span> : null}
    </Go>
  );
}

export const SourceButton = ({ light }) => <Go href={github} light={light} icon={<Out />}>Read the source</Go>;

/** A one-line install command that copies itself. */
export function CopyLine({ command, label }) {
  const [said, setSaid] = useState(label);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setSaid("Copied");
    } catch {
      setSaid("Select the line to copy it");
    }
    setTimeout(() => setSaid(label), 1800);
  };
  return <button type="button" className="cmd" onClick={copy}>{command}<small>{said}</small></button>;
}

// A torn edge, the same on every visit for the same seed: the paper, and the paler torn fibres under it.
function edge(seed, up) {
  let a = seed * 9301 + 49297;
  const random = () => (a = (a * 1664525 + 1013904223) % 4294967296) / 4294967296;
  const points = [];
  let y = 26;
  for (let x = 0; x < 1440; x += 3 + random() * 13) {
    points.push([x, y]);
    y = Math.min(42, Math.max(8, y + (random() - 0.5) * 9 + (26 - y) * 0.05));
  }
  points.push([1440, y]);
  const line = (offset, frayed) => points
    .map(([px, py]) => `${px.toFixed(1)} ${(py + offset + (frayed ? Math.sin(px * 0.21) * 1.6 + Math.sin(px * 0.043) * 2.2 : 0)).toFixed(1)}`)
    .join("L");
  const from = up ? 54 : 0;
  return [`M0 ${from}L${line(up ? -6 : 6, true)}L1440 ${from}Z`, `M0 ${from}L${line(0)}L1440 ${from}Z`];
}
export function Torn({ seed, up = false, className = "torn" }) {
  const [fibre, paper] = edge(seed, up);
  return (
    <svg className={`${className}${up ? " up" : ""}`} viewBox="0 0 1440 54" preserveAspectRatio="none" aria-hidden="true">
      <path d={fibre} fill="#f7f5f0" /><path d={paper} fill="#dfddd7" />
    </svg>
  );
}

/** The marsh, or one layer of it (public/art, painted by scripts/marsh.c). Its size keeps its place until it's there:
 * without one a browser may take it to be out of sight, and never fetch it. */
const sizes = { far: [2400, 666], near: [2400, 635], reeds: [2000, 605], sky: [2400, 1350] };
export const Painted = ({ name, kind }) => <img className={kind} src={art(name)} width={sizes[kind][0]} height={sizes[kind][1]} alt="" loading="lazy" decoding="async" />;
/** At dusk it comes in layers, so that the night and its stars can come between them. */
export const Dusk = () => <><Painted name="sky-dusk" kind="sky" /><Painted name="far-dusk" kind="far" /><Painted name="near-dusk" kind="near" /></>;
export const DuskReeds = () => <Painted name="reeds-dusk" kind="reeds" />;

// The bar at the top: three links and the download. On a phone, the download.
/** `children`: what a page adds to the bar, before the download. */
export function SiteHeader({ home = false, children }) {
  const prefix = home ? "" : base;
  const to = (href) => (href.startsWith("#") ? `${prefix}${href}` : href.startsWith("/") ? sitePath(href) : href);
  return (
    <>
      <div className="progress" aria-hidden="true" />
      <header className="bar">
        <a className="brand" href={home ? "#top" : base} aria-label="Murmur, home"><Bird />Murmur</a>
        <nav aria-label="Primary">{links.map(([href, label]) => <a key={href} href={to(href)}>{label}</a>)}</nav>
        {children}
        <a className="get" href={`${prefix}#install`}>Download</a>
      </header>
    </>
  );
}

const alternatives = guides.filter((g) => g.path.includes("-alternative/"));
const others = guides.filter((g) => !g.path.includes("-alternative/"));

// The footer: the paper tears on the marsh at night, with every part of the site, so every page reaches every other.
export function SiteFooter({ current }) {
  const home = current === "/";
  const prefix = home ? "" : base;
  const app = [["#top", "See it work"], ["#live", "Live mode"], ["#later", "Reminders"], ["#languages", "Languages"], ["#privacy", "Privacy"]].map(([at, label]) => [`${prefix}${at}`, label])
    .concat([["", "Everything it does"], ["#meetings", "Meetings"], ["#memory", "Memory"], ["#questions", "Questions"]].map(([at, label]) => [current === features && at ? at : `${sitePath(features)}${at}`, label]));
  const project = [[github, "GitHub"], [`${github}/releases`, "Releases"], [`${github}/blob/main/CONTRIBUTING.md`, "Contributing"], [`${github}/blob/main/GOVERNANCE.md`, "Governance"], [`${github}/issues`, "Report a bug"]];
  const here = (path) => (current === path ? "page" : undefined);
  const guide = (g) => <li key={g.path}><a href={sitePath(g.path)} aria-current={here(g.path)}>{g.nav}</a></li>;
  return (
    <footer className="foot">
      <Torn seed={21} />
      <div className="world" aria-hidden="true"><Dusk /><div className="night" /></div>
      <canvas id="star-flock" aria-hidden="true" />
      <div className="world" aria-hidden="true"><DuskReeds /><div className="ground" /></div>
      <div className="foot-in">
        <div>
          <h2>Say something.</h2>
          <Go href={`${prefix}#install`} light>Download Murmur</Go>
        </div>
        <div className="foot-links">
          <nav aria-labelledby="foot-app"><h3 id="foot-app">Murmur</h3><ul>{app.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}</ul></nav>
          <nav aria-labelledby="foot-compare"><h3 id="foot-compare">Compare</h3><ul>{alternatives.map(guide)}</ul></nav>
          <nav aria-labelledby="foot-guides"><h3 id="foot-guides">Guides</h3><ul>{others.map(guide)}<li><a href={sitePath("/film/")} aria-current={here("/film/")}>The film</a></li></ul></nav>
          <nav aria-labelledby="foot-project"><h3 id="foot-project">Project</h3><ul>{project.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}</ul></nav>
        </div>
      </div>
      <div className="foot-end">
        <p>Made in Bangalore by <a href="https://shubhamsweb.netlify.app/">Shubham Agrawal</a></p>
        <p><a href={sarvamProgram}>Part of the Sarvam Startup Program</a></p>
        <p>MIT licence for the code. Parakeet is NVIDIA’s, EmbeddingGemma is Google DeepMind’s and Saaras is Sarvam’s, each under its own licence.</p>
      </div>
    </footer>
  );
}
