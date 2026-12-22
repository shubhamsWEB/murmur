import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

// The version and size shown on the site come from the newest GitHub release of the app, so the page never drifts
// from what the Download button gets. Without network access, they come from the app's source next door.
const root = (path) => fileURLToPath(new URL(path, import.meta.url));

function appVersion() {
  try {
    const plist = readFileSync(root("../Resources/Info.plist"), "utf8");
    return plist.match(/<key>CFBundleShortVersionString<\/key>\s*<string>([^<]+)<\/string>/)?.[1] ?? "0.1.0";
  } catch {
    return "0.1.0";
  }
}

function dmgSizeMB(version) {
  for (const path of [`../dist/Murmur-${version}.dmg`, `public/downloads/Murmur-${version}.dmg`]) {
    const file = root(path);
    if (existsSync(file)) return Math.max(1, Math.round(statSync(file).size / 1_000_000));
  }
  return null;
}

// GitHub's API, with the workflow's token when there is one (GitHub allows 60 unsigned questions an hour, shared by
// everyone on the same machine).
const githubHeaders = {
  Accept: "application/vnd.github+json",
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
};

// `npm run build` runs Vite twice (the browser build and the server build that pre-renders the pages). Both must show
// the same numbers, or the page and its pre-rendered HTML disagree, so the first build's answers are kept for the
// second, for ten minutes.
async function cached(name, read) {
  const file = root(`node_modules/.cache/murmur-site/${name}.json`);
  try {
    if (Date.now() - statSync(file).mtimeMs < 10 * 60_000) return JSON.parse(readFileSync(file, "utf8")).value;
  } catch {}
  // Kept whether GitHub answered or not: a second build that reached GitHub after the first didn't would disagree too.
  const value = await read();
  try {
    mkdirSync(root("node_modules/.cache/murmur-site"), { recursive: true });
    writeFileSync(file, JSON.stringify({ value }));
  } catch {}
  return value;
}

// The newest GitHub release, so the built page matches what the Download button gets.
async function latestRelease() {
  try {
    const response = await fetch("https://api.github.com/repos/shubhamsWEB/murmur-app/releases/latest", {
      headers: githubHeaders,
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;
    const data = await response.json();
    const asset = data.assets?.find((a) => a.name === "Murmur.dmg") ?? data.assets?.find((a) => a.name.endsWith(".dmg"));
    const windows = data.assets?.find((a) => a.name === "Murmur-Windows-Setup.exe");
    return {
      version: String(data.tag_name || "").replace(/^v/, ""),
      sizeMB: asset ? Math.max(1, Math.round(asset.size / 1_000_000)) : null,
      windowsMB: windows ? Math.max(1, Math.round(windows.size / 1_000_000)) : null,
    };
  } catch {
    return null;
  }
}

// The open-source numbers on the page (stars, releases, commits, merged pull requests, languages and the people who
// wrote it), read from GitHub when the site is built. The page refreshes the star count when it opens; the rest
// follows the hourly rebuild. Null without network access, and the page shows what src/repo.js has instead.
async function github(path) {
  const response = await fetch(`https://api.github.com/${path}`, {
    headers: githubHeaders,
    signal: AbortSignal.timeout(6000),
  });
  if (!response.ok) throw new Error(`${path}: ${response.status}`);
  return response.json();
}

async function repoStats() {
  const repo = "repos/shubhamsWEB/murmur-app";
  try {
    const monthAgo = new Date(Date.now() - 30 * 86_400_000).toISOString().slice(0, 10);
    const [info, releases, people, languages, merged] = await Promise.all([
      github(repo),
      github(`${repo}/releases?per_page=100`),
      github(`${repo}/contributors?per_page=100&anon=1`),
      github(`${repo}/languages`),
      github(`search/issues?q=repo:shubhamsWEB/murmur-app+is:pr+is:merged+merged:>=${monthAgo}&per_page=1`),
    ]);
    // Every published release, the Windows betas included, as GitHub counts them on the repository page.
    const published = releases.filter((r) => !r.draft);
    const total = Object.values(languages).reduce((sum, bytes) => sum + bytes, 0) || 1;
    return {
      stars: info.stargazers_count,
      description: info.description,
      topics: info.topics,
      releases: published.length,
      since: published.at(-1)?.published_at ?? null,
      commits: people.reduce((sum, p) => sum + (p.contributions || 0), 0),
      mergedMonth: merged.total_count,
      languages: Object.entries(languages).map(([name, bytes]) => [name, Math.round((1000 * bytes) / total) / 10]),
      // People, not automation: bots, and Claude's account (its commits are co-written with the people listed).
      people: people
        .filter((p) => p.type === "User" && !/\[bot\]$/.test(p.login) && p.login !== "claude")
        .map((p) => ({ login: p.login, avatar: p.avatar_url, url: p.html_url })),
    };
  } catch {
    return null;
  }
}

// release.txt next to the pages: the app version this build shows. The Pages workflow compares it with the newest
// release every hour and builds the site again when a new one is out, so the Mac and Windows downloads, version and
// sizes on the built pages follow each release on their own.
function releaseStamp(version) {
  return {
    name: "murmur-release-stamp",
    apply: "build",
    generateBundle(options) {
      if (options.format === "es" && !this.meta.watchMode) this.emitFile({ type: "asset", fileName: "release.txt", source: `${version}\n` });
    },
  };
}

export default defineConfig(async () => {
  // Newest release on GitHub first; otherwise, next to the app's source, its Info.plist and built DMG.
  const [release, stats] = await Promise.all([cached("release", latestRelease), cached("repo", repoStats)]);
  const version = release?.version || appVersion();
  const sizeMB = release?.sizeMB ?? dmgSizeMB(version);
  return {
    // GitHub Pages serves the site from /<repo>/ (here /murmur/); the Pages workflow sets BASE_PATH.
    base: process.env.BASE_PATH || "/",
    plugins: [react(), releaseStamp(version)],
    define: {
      __MURMUR_VERSION__: JSON.stringify(version),
      __MURMUR_DMG_MB__: JSON.stringify(sizeMB),
      __MURMUR_WINDOWS_MB__: JSON.stringify(release?.windowsMB ?? null),
      __MURMUR_REPO__: JSON.stringify(stats),
    },
  };
});
