/* global __MURMUR_REPO__ */
import { useEffect, useState } from "react";
import { repo } from "./release";

// The open-source numbers the page shows, read from GitHub when the site is built (vite.config.js). These are what
// it shows when the build couldn't reach GitHub: the numbers on 16 December 2026.
const fallback = {
  stars: 2,
  description: "Free, private voice assistant for macOS. Dictate in any app, find files by describing them, and get things done by voice. Speech stays on your Mac.",
  topics: ["local-first", "speech-to-text", "on-device-ai", "dictation", "swift", "privacy"],
  releases: 36,
  since: "2026-10-13T21:59:48Z",
  commits: 380,
  mergedMonth: 20,
  languages: [["Swift", 74], ["Rust", 17.9], ["JavaScript", 3.4], ["Python", 1.4], ["CSS", 1.2], ["HTML", 1.1], ["Shell", 0.9]],
  people: [
    { login: "shubhamsWEB", avatar: null, url: "https://github.com/shubhamsWEB" },
    { login: "ARahim3", avatar: null, url: "https://github.com/ARahim3" },
  ],
};

export const repoStats = { ...fallback, ...(__MURMUR_REPO__ || {}) };

// The topics shown on the repository card: the ones that say what Murmur is, in this order when GitHub has them.
const shownTopics = ["local-first", "speech-to-text", "on-device-ai", "dictation", "voice-assistant", "swift", "privacy"];
export const topics = shownTopics.filter((t) => repoStats.topics.includes(t)).slice(0, 6);

// Swift, Rust and JavaScript by name, everything else as "Other", each to one decimal place.
export function languageShares() {
  const named = ["Swift", "Rust", "JavaScript"];
  const shares = named.map((name) => [name, repoStats.languages.find(([n]) => n === name)?.[1] ?? 0]).filter(([, share]) => share > 0);
  const other = Math.max(0, Math.round((100 - shares.reduce((sum, [, share]) => sum + share, 0)) * 10) / 10);
  return other > 0 ? [...shares, ["Other", other]] : shares;
}

// "13 October": the first release's day, in India's time, where the releases are made.
export const sinceText = repoStats.since
  ? new Date(repoStats.since).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "Asia/Kolkata" })
  : null;

// The star count, as built, then as GitHub has it when the page opens.
let asked = null;
export function useStars() {
  const [stars, setStars] = useState(repoStats.stars);
  useEffect(() => {
    let cancelled = false;
    asked ??= fetch(`https://api.github.com/repos/${repo}`, { headers: { Accept: "application/vnd.github+json" } })
      .then((response) => (response.ok ? response.json() : null))
      .catch(() => null);
    asked.then((data) => {
      if (!cancelled && Number.isFinite(data?.stargazers_count)) setStars(data.stargazers_count);
    });
    return () => { cancelled = true; };
  }, []);
  return stars;
}

// 1234 → "1.2k", as GitHub shows it.
export const count = (n) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 10_000 ? 0 : 1).replace(/\.0$/, "")}k` : String(n ?? ""));
