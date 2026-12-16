import { DownloadButton, StarButton, TerminalLine, github } from "./Parts";
import { features, jobs, leadThreads, memorySources, runsOn, spoken } from "./content";
import { languageShares, repoStats, sinceText, topics } from "./repo";
import { downloadUrl, releasesUrl } from "./release";

// The open-source parts of the home page: what Murmur runs on, the seven things it does, the code and the people
// behind it, and the three ways to install it. Framed sections with hairline rules, as on Zed's and Supabase's pages.

// Under the hero: the models it runs on.
export function RunsOn() {
  return (
    <section className="runs-on frame" aria-label="What Murmur runs on">
      {runsOn.map(([label, names, note]) => (
        <div key={label}>
          <h2>{label}</h2>
          <ul>{names.map((name) => <li key={name}>{name}</li>)}</ul>
          <p>{note}</p>
        </div>
      ))}
    </section>
  );
}

function Where({ on: [mac, windows] }) {
  const chip = (name, value) => value === true
    ? <li key={name} className="ft-yes"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{name}</li>
    : <li key={name} className="ft-partly">{value === false ? `Not on ${name} yet` : `${name}: ${value.toLowerCase()}`}</li>;
  return <ul className="ft-where" aria-label="Where it works">{chip("Mac", mac)}{chip("Windows", windows)}</ul>;
}

const pictures = {
  write: (
    <ul className="ft-card ft-lines">
      {[spoken[0], spoken[1], spoken[2], spoken[5]].map(([line, lang]) => <li key={line}><q className="voice">{line}</q><span>{lang}</span></li>)}
    </ul>
  ),
  reply: (
    <div className="ft-card ft-reply" aria-hidden="true">
      <span className="ft-note">yes but after 5</span>
      <svg viewBox="0 0 24 24"><path d="M12 4v15m0 0l-6-6m6 6l6-6" /></svg>
      <span className="ft-box">Yes, I can join, but only after 5. Does that work?</span>
    </div>
  ),
  ask: (
    <div className="ft-card ft-ask">
      <span>With text selected, say</span>
      <ul><li>“Make this shorter”</li><li>“Translate it to Hindi”</li><li>“Sum this up”</li></ul>
    </div>
  ),
  do: (
    <dl className="ft-card ft-jobs">
      {jobs.slice(1).map(([said, does]) => <div key={said}><dt><q className="voice">{said}</q></dt><dd>{does}</dd></div>)}
    </dl>
  ),
  find: (
    <div className="ft-card ft-find" aria-hidden="true">
      <span className="ft-query"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="M16.5 16.5L21 21" /></svg>photos on the beach</span>
      <span className="ft-photos"><i /><i /><i /></span>
    </div>
  ),
  meet: (
    <ul className="ft-card ft-threads">
      {leadThreads.map(([who, what, tag]) => <li key={who}><span><b>{who}</b> {what}</span><em>{tag}</em></li>)}
    </ul>
  ),
  remember: <ul className="ft-sources">{memorySources.slice(0, 8).map((s) => <li key={s}>{s}</li>)}</ul>,
};

// The seven things the key does, at a glance, before each gets its own part of the page.
export function Features() {
  return (
    <section className="features frame" id="features" aria-labelledby="features-title">
      <header className="frame-head">
        <h2 id="features-title">Hold one key. <span>Murmur types, answers, acts, finds, takes notes and remembers.</span></h2>
        <p>Hold fn and talk, or tap it in a reply box. Clear commands like “open Slack” run at once; everything else is typed. Every example uses made-up names.</p>
      </header>
      <div className="ft-grid">
        {features.map((f) => (
          <article key={f.id} className={`ft${f.wide ? " wide" : ""}`} aria-labelledby={`ft-${f.id}`}>
            <a className="ft-name" href={f.more}>{f.name}</a>
            <h3 id={`ft-${f.id}`}>{f.title}</h3>
            <p>{f.text}</p>
            {pictures[f.id]}
            <Where on={f.on} />
          </article>
        ))}
      </div>
    </section>
  );
}

const files = [
  [".github/workflows", "Builds the Mac and Windows releases"],
  ["Sources", "The Mac app, in Swift"],
  ["shell", "The Windows app, in Rust and Tauri"],
  ["Tests", "Tests for speech, search and commands"],
  ["scripts", "Releases, packaging and model tools"],
  ["build.sh", "Builds the Mac app on your Mac"],
];

const help = [
  [`${github}/issues/new`, "Report a bug", "Open an issue with your Mac or Windows version, the Murmur version, what you did and what happened."],
  [`${github}/blob/main/CONTRIBUTING.md`, "Send a change", "For anything bigger than a fix, open an issue first so you agree on the approach before you build it."],
  [`${github}/blob/main/GOVERNANCE.md`, "How decisions are made", "Anyone can propose a change in an issue. The maintainer decides and writes down why."],
];

// The code: where it lives, what it's written in, how fast it moves and who wrote it.
export function OpenSource({ version, recentReleases }) {
  const shares = languageShares();
  const stats = [
    [repoStats.releases, sinceText ? `Releases since ${sinceText}` : "Releases"],
    [repoStats.commits, "Commits"],
    [repoStats.mergedMonth, "Pull requests merged in the last 30 days"],
    [version, recentReleases[0] && recentReleases[0][0] === version ? `Latest version, out ${recentReleases[0][1].replace(/ \d{4}$/, "")}` : "Latest version"],
  ].filter(([value]) => value != null && value !== "");
  const people = repoStats.people.slice(0, 8);
  return (
    <section className="open-source frame" id="open-source" aria-labelledby="open-source-title">
      <div className="os-top">
        <div className="os-copy">
          <h2 id="open-source-title">Built in the open. <span>Every line is on GitHub.</span></h2>
          <p>Murmur is MIT licensed. The Mac app is written in Swift and the Windows app in Rust. Read how it works, build it yourself, or send a fix. GitHub Actions builds each release from the code you can read.</p>
          <div className="os-actions">
            <StarButton label="Star on GitHub" className="large" />
            <a className="button-quiet" href={github}>Read the code</a>
          </div>
        </div>
        <div className="repo-card">
          <div className="repo-bar"><span aria-hidden="true" /><span aria-hidden="true" /><span aria-hidden="true" /><span className="repo-url">github.com/shubhamsWEB/murmur-app</span></div>
          <div className="repo-body">
            <p className="repo-name"><a href={github}><span>shubhamsWEB /</span> murmur-app</a><span className="repo-public">Public</span><span className="repo-licence">MIT licence</span></p>
            {repoStats.description && <p className="repo-about">{repoStats.description}</p>}
            {topics.length > 0 && <ul className="repo-topics">{topics.map((t) => <li key={t}>{t}</li>)}</ul>}
            <ul className="repo-files">{files.map(([name, what]) => <li key={name}><code>{name}</code><span>{what}</span></li>)}</ul>
            <div className="repo-langs">
              <div className="repo-bar-chart" role="img" aria-label={`Languages: ${shares.map(([n, s]) => `${n} ${s}%`).join(", ")}`}>
                {shares.map(([name, share]) => <span key={name} className={`lang-${name.toLowerCase()}`} style={{ width: `${share}%` }} />)}
              </div>
              <ul aria-hidden="true">{shares.map(([name, share]) => <li key={name}><i className={`lang-${name.toLowerCase()}`} />{name} {share.toFixed(1)}%</li>)}</ul>
            </div>
          </div>
        </div>
      </div>

      <dl className="os-stats">
        {stats.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>

      {people.length > 0 && (
        <div className="os-people">
          <ul aria-hidden="true">
            {people.map((p) => <li key={p.login}>{p.avatar ? <img src={`${p.avatar}${p.avatar.includes("?") ? "&" : "?"}s=80`} alt="" width="38" height="38" loading="lazy" /> : p.login.slice(0, 2).toUpperCase()}</li>)}
            <li className="you">+</li>
          </ul>
          <p>Written by {people.map((p, i) => <span key={p.login}>{i > 0 && (i === people.length - 1 ? " and " : ", ")}<a href={p.url}>{p.login}</a></span>)} so far. Small pull requests that do one thing get reviewed fastest.</p>
        </div>
      )}

      <div className="os-releases">
        <div className="os-releases-head">
          <h3>Recent releases</h3>
          <a href={releasesUrl}>All {repoStats.releases} releases and their notes</a>
        </div>
        <ul>
          {recentReleases.slice(0, 3).map(([v, date, text]) => (
            <li key={v}>
              <a href={`${releasesUrl}/tag/v${v}`}>
                <span className="os-release-top"><b>{v}</b><span>{date}</span></span>
                <span className="os-release-text">{text}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <ul className="os-help">
        {help.map(([href, title, text]) => <li key={title}><a href={href}><b>{title}</b><span>{text}</span></a></li>)}
      </ul>

      <div className="os-band">
        <p>If Murmur saves you some typing, a star helps other people find it.</p>
        <StarButton label="Star on GitHub" className="large" />
      </div>
    </section>
  );
}

// Three ways in: the Mac, Windows, or the source.
export function Install({ version, sizeText, windows }) {
  return (
    <section className="install frame" id="install" aria-labelledby="install-title">
      <header className="install-head">
        <h2 id="install-title">Set up in five minutes</h2>
        <p>Download it, choose how you speak, and hold the key. There’s no account to make, and Murmur updates itself after that.</p>
      </header>
      <div className="install-cards">
        <div className="install-card">
          <h3>Mac</h3>
          <p className="install-what">Murmur {version}{sizeText ? `, ${sizeText}` : ""}. Apple silicon, macOS 14 or later.</p>
          <DownloadButton os="mac" href={downloadUrl} />
          <TerminalLine label="Or one line in Terminal" command="curl -fsSL https://usemurmur.live/install.sh | sh" />
          <p className="install-note">Checks the SHA-256 and Apple’s signature before it installs. It never uses sudo.</p>
        </div>
        <div className="install-card">
          <h3>Windows</h3>
          <p className="install-what">Murmur {version}{windows.sizeText ? `, ${windows.sizeText}` : ""}. 64-bit Windows 10 or 11.</p>
          <DownloadButton os="windows" href={windows.url} />
          <TerminalLine label="Or one line in PowerShell, with no SmartScreen step" command="irm https://usemurmur.live/install.ps1 | iex" />
          <p className="install-note">Checks the SHA-256 before it runs the installer. The installer isn’t code-signed yet: if SmartScreen warns, click More info, then Run anyway.</p>
        </div>
        <div className="install-card source">
          <h3>From source</h3>
          <p className="install-what">The Mac app, on an Apple silicon Mac with Xcode 26.</p>
          <TerminalLine command={"git clone https://github.com/shubhamsWEB/murmur-app\ncd murmur-app\n./build.sh"} />
          <p className="install-note">The first build fetches packages and compiles llama.cpp, so give it ten minutes or more. The Windows build is in the <a href={`${github}#build-from-source`}>README</a>.</p>
        </div>
      </div>
      <p className="install-foot">Every release lists its changes and checksums on <a href={releasesUrl}>GitHub</a>.</p>
    </section>
  );
}
