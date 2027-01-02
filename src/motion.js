import { useEffect, useRef, useState } from "react";
import { clamp, mix, part, skyFlock, smooth, starFlock, voiceFlock } from "./flocks";
import { marshPainter } from "./marsh";
import { acts, day } from "./content";

// All the scroll motion on the site. The components only draw what's there; this moves it, once a frame, while it's on
// screen. index.html puts "moving" on <html> before the page is drawn, unless the visitor asked for less motion (or has
// no JavaScript): then nothing is pinned, every scene is laid out in full, and each flock is drawn once.

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => setReduced(query.matches);
    read();
    query.addEventListener("change", read);
    return () => query.removeEventListener("change", read);
  }, []);
  return reduced;
}

/** How far a pinned section has scrolled, from 0 (just pinned) to 1 (about to let go). */
const pinned = (el) => {
  const { top, height } = el.getBoundingClientRect();
  return -top / Math.max(1, height - window.innerHeight);
};
const onScreen = ({ top, bottom }) => top < window.innerHeight && bottom > 0;

// The day: the paper tears open over the first stretch, then each hour gets the same share of what's left.
const TORN = 0.13;
const hourAt = (progress) => (progress < 0.115 ? -1 : clamp(Math.floor((progress - TORN) / ((1 - TORN) / day.length)), 0, day.length - 1));

/** Scrolls to an hour of the day, or to one of the seven things. */
export function goTo(section, share) {
  const top = section.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: top + (section.offsetHeight - window.innerHeight) * share, behavior: "smooth" });
}
export const hourShare = (i) => TORN + ((i + 0.5) * (1 - TORN)) / day.length;

/** Runs every page's motion. `onHour` and `onAct` hear which hour and which of the seven things is showing. */
export function usePageMotion({ onHour, onAct } = {}) {
  const heard = useRef({});
  heard.current = { onHour, onAct };

  useEffect(() => {
    const root = document.documentElement;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const $ = (selector) => document.querySelector(selector);
    const $$ = (selector) => [...document.querySelectorAll(selector)];

    const bar = $(".bar");
    const line = $(".progress");
    const drifting = $$(".hero-copy, .hero-mac");
    const flight = $(".flight");
    const voice = $(".voice");
    const marsh = $(".day");
    const over = $(".over");
    const seven = $(".seven");
    const dark = $(".live");
    const footer = $(".foot");
    const sheets = $$(".sheet");
    const hours = $(".hours");
    const sections = $$(".sec");
    const grows = $$("[data-grow]");
    const stage = $$(".stage > img");

    const painter = marshPainter();
    let still = query.matches;
    let flocks = {};
    let frame = 0;
    let gone = false;
    let hour = null;
    let act = null;
    let width = window.innerWidth;
    let read = "";

    const tick = (now) => {
      const vh = window.innerHeight;
      const time = still ? 8 : now / 1000;
      const scrolled = window.scrollY;
      // Written on the line itself: a number on <html> would have the whole page styled again on every frame.
      const along = clamp(scrolled / Math.max(1, root.scrollHeight - vh)).toFixed(4);
      if (line && along !== read) { read = along; line.style.transform = `scaleX(${along})`; }

      if (flight && onScreen(flight.getBoundingClientRect())) {
        flocks.voice?.draw(clamp(scrolled / vh), still ? 0.95 : clamp(pinned(voice)), time, !still);
        if (!still) {
          const lift = Math.min(scrolled, vh * 1.2).toFixed(0);
          for (const el of drifting) el.style.setProperty("--lift", lift);
          const p = pinned(voice);
          voice.dataset.step = p < 0.3 ? 0 : p < 0.52 ? 1 : p < 0.76 ? 2 : 3;
        }
      }

      let overMarsh = false;
      if (marsh) {
        const box = marsh.getBoundingClientRect();
        if (!still && box.top < vh * 3) painter.load();  // the pictures, a little before they're needed
        if (onScreen(box)) {
          const p = still ? 0.55 : clamp(pinned(marsh));
          const open = smooth(part(p, 0, 0.115));
          sheets[0].style.transform = `translateY(${-open * 112}%)`;
          sheets[1].style.transform = `translateY(${open * 116}%)`;
          flocks.sky?.draw(p, time, !still);
          if (!still) {
            const next = hourAt(p);
            if (next !== hour) heard.current.onHour?.(hour = next);
            const each = (1 - TORN) / day.length;
            hours.style.setProperty("--h", clamp((p - TORN - each / 2) / (1 - TORN - each)));
            hours.style.opacity = smooth(part(p, 0.09, 0.13));
            overMarsh = box.top < 30 && p > 0.06 && over.getBoundingClientRect().top > 40;
          }
        }
      }

      if (seven && window.innerWidth > 860) {
        const next = clamp(Math.floor(clamp(pinned(seven)) * acts.length), 0, acts.length - 1);
        if (next !== act) {
          heard.current.onAct?.(act = next);
          stage.forEach((img, i) => { img.style.transform = `translateX(${-next * (i ? 2.6 : 1.2)}%) scale(${1 + next * (i ? 0.03 : 0.012)})`; });
        }
      }

      for (const el of sections) {
        const box = el.getBoundingClientRect();
        if (onScreen(box)) el.style.setProperty("--drawn", still ? 1 : smooth(part(vh - box.top, vh * 0.02, vh * 0.55)).toFixed(4));
      }
      for (const el of grows) {
        const box = el.getBoundingClientRect();
        if (onScreen(box)) el.style.setProperty("--grown", still ? 1 : mix(0.84, 1, smooth(part(vh - box.top, 0, vh * 0.75))).toFixed(4));
      }

      const night = footer?.getBoundingClientRect();
      if (night && night.top < vh) flocks.stars?.draw(still ? 1 : clamp((vh - night.top) / Math.min(night.height, vh * 1.05)), time);
      const darkBox = dark?.getBoundingClientRect();
      const onDark = Boolean(darkBox && darkBox.top < 30 && darkBox.bottom > 40);
      bar.classList.toggle("on-dark", onDark);
      bar.classList.toggle("on-sky", onDark || overMarsh || Boolean(night && night.top < 30));
    };

    const loop = (now) => {
      tick(now);
      frame = requestAnimationFrame(loop);
    };
    const once = () => tick(performance.now());
    const start = () => {
      cancelAnimationFrame(frame);
      root.classList.toggle("moving", !still);
      Object.values(flocks).forEach((f) => f.size());
      if (still) once();
      else frame = requestAnimationFrame(loop);
    };

    let waiting = 0;
    const resized = () => {
      clearTimeout(waiting);
      waiting = setTimeout(() => {
        // A phone's address bar sliding away changes only the height: not worth redrawing the flocks for.
        if (window.innerWidth === width && width <= 860) return;
        width = window.innerWidth;
        act = null;
        Object.values(flocks).forEach((f) => f.size());
        if (still) once();
      }, 120);
    };
    const changed = () => { still = query.matches; start(); };
    const scrolledStill = () => { if (still) once(); };

    // The typed line is drawn in the page's own font, so it has to be there first.
    const font = document.fonts?.load ? document.fonts.load('500 80px "Host Grotesk"').catch(() => {}) : Promise.resolve();
    font.then(() => {
      if (gone) return;
      const canvas = (id) => document.getElementById(id);
      if (canvas("voice-flock")) flocks.voice = voiceFlock(canvas("voice-flock"), $(".voice .pin"));
      if (canvas("sky-flock")) flocks.sky = skyFlock(canvas("sky-flock"), painter);
      if (canvas("star-flock")) flocks.stars = starFlock(canvas("star-flock"));
      start();
    });

    window.addEventListener("resize", resized);
    window.addEventListener("scroll", scrolledStill, { passive: true });
    query.addEventListener("change", changed);
    return () => {
      gone = true;
      flocks = {};
      cancelAnimationFrame(frame);
      clearTimeout(waiting);
      window.removeEventListener("resize", resized);
      window.removeEventListener("scroll", scrolledStill);
      query.removeEventListener("change", changed);
    };
  }, []);
}

/** True once the element has come into view (at once, with reduced motion or no observer). */
export function useSeen(ref) {
  const [seen, setSeen] = useState(true);
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    if (ref.current.getBoundingClientRect().top < window.innerHeight) return undefined;
    setSeen(false);
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setSeen(true); io.disconnect(); }
    }, { threshold: 0.35 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref]);
  return seen;
}

/** Calls `step` every `every` ms while the tab is in front, never with reduced motion. */
export function useBeat(every, step) {
  const latest = useRef(step);
  latest.current = step;
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return undefined;
    const timer = setInterval(() => { if (!document.hidden) latest.current(); }, every);
    return () => clearInterval(timer);
  }, [every, reduced]);
}
